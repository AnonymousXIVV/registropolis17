import React, { createContext, useContext, useState, useCallback } from 'react';

export type ListingSection = 'marketplace' | 'job' | 'service' | 'real-estate' | 'transport' | 'event';
export type ListingStatus = 'active' | 'paused' | 'sold';

export interface UserListing {
  id: string;
  section: ListingSection;
  data: any;
  createdAt: Date;
  status: ListingStatus;
}

interface UserListingsContextValue {
  listings: UserListing[];
  addListing: (section: ListingSection, data: any) => void;
  removeListing: (id: string) => void;
  updateListing: (id: string, data: any) => void;
  setListingStatus: (id: string, status: ListingStatus) => void;
  getListingsForSection: (section: ListingSection) => any[];
  totalCount: number;
}

const UserListingsContext = createContext<UserListingsContextValue>({
  listings: [],
  addListing: () => {},
  removeListing: () => {},
  updateListing: () => {},
  setListingStatus: () => {},
  getListingsForSection: () => [],
  totalCount: 0,
});

export const UserListingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [listings, setListings] = useState<UserListing[]>([]);

  const addListing = useCallback((section: ListingSection, data: any) => {
    setListings(prev => [{ id: data.id ?? `u_${Date.now()}`, section, data, createdAt: new Date(), status: 'active' }, ...prev]);
  }, []);

  const removeListing = useCallback((id: string) => {
    setListings(prev => prev.filter(l => l.id !== id));
  }, []);

  const updateListing = useCallback((id: string, data: any) => {
    setListings(prev => prev.map(l => l.id === id ? { ...l, data } : l));
  }, []);

  const setListingStatus = useCallback((id: string, status: ListingStatus) => {
    setListings(prev => prev.map(l => l.id === id ? { ...l, status } : l));
  }, []);

  const getListingsForSection = useCallback(
    (section: ListingSection) => listings.filter(l => l.section === section && l.status !== 'paused').map(l => l.data),
    [listings],
  );

  return (
    <UserListingsContext.Provider value={{ listings, addListing, removeListing, updateListing, setListingStatus, getListingsForSection, totalCount: listings.length }}>
      {children}
    </UserListingsContext.Provider>
  );
};

export const useUserListings = () => useContext(UserListingsContext);
