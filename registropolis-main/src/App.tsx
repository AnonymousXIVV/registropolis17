import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import { SidebarProvider } from "@/context/SidebarContext";
import { UserListingsProvider } from "@/context/UserListingsContext";
import { ChatProvider } from "@/context/ChatContext";
import { SavedProvider } from "@/context/SavedContext";
import { RecentlyViewedProvider } from "@/context/RecentlyViewedContext";
import { ReviewsProvider } from "@/context/ReviewsContext";
import { SellerCompareProvider } from "@/context/SellerCompareContext";
import { PriceAlertProvider } from "@/context/PriceAlertContext";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import ListingDetailRoute from "./pages/ListingDetailRoute";
import SavedListingsPage from "./pages/SavedListingsPage";
import RecentlyViewedPage from "./pages/RecentlyViewedPage";
import SellerProfilePage from "./pages/SellerProfilePage";
import SellerComparePage from "./pages/SellerComparePage";
import PriceAlertsPage from "./pages/PriceAlertsPage";
import NotFound from "./pages/NotFound";
import Admin from "./pages/Admin";
import SellerCompareBar from "@/components/compare/SellerCompareBar";
import { AnimatePresence } from "framer-motion";
import { useEffect } from "react";

document.title = "Buzzer — Community Platform";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false, staleTime: 5 * 60 * 1000 },
  },
});

const ThemeInitializer = () => {
  useEffect(() => {
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
  }, []);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeInitializer />
    <AuthProvider>
      <BrowserRouter>
        <ChatProvider>
        <UserListingsProvider>
        <SavedProvider>
        <ReviewsProvider>
        <RecentlyViewedProvider>
        <PriceAlertProvider>
        <SellerCompareProvider>
        <SidebarProvider>
          <div className="w-full h-full">
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <AnimatePresence mode="wait">
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/dashboard/:section" element={<Dashboard />} />
                  <Route path="/dashboard/saved" element={<SavedListingsPage />} />
                  <Route path="/dashboard/recently-viewed" element={<RecentlyViewedPage />} />
                  <Route path="/dashboard/:section/:id" element={<ListingDetailRoute />} />
                  <Route path="/dashboard/seller/:sellerName" element={<SellerProfilePage />} />
                  <Route path="/dashboard/compare" element={<SellerComparePage />} />
                  <Route path="/dashboard/price-alerts" element={<PriceAlertsPage />} />
                  <Route path="/admin" element={<Admin />} />

                  {/* Removed section redirects → dashboard */}
                  <Route path="/auth"  element={<Navigate to="/dashboard" replace />} />
                  <Route path="/setup" element={<Navigate to="/dashboard" replace />} />
                  <Route path="/food"  element={<Navigate to="/dashboard" replace />} />
                  <Route path="/taxi"  element={<Navigate to="/dashboard" replace />} />

                  {/* Legacy section redirects */}
                  <Route path="/messages"    element={<Navigate to="/dashboard/messages"    replace />} />
                  <Route path="/marketplace" element={<Navigate to="/dashboard/marketplace" replace />} />
                  <Route path="/jobs"        element={<Navigate to="/dashboard/jobs"        replace />} />
                  <Route path="/services"    element={<Navigate to="/dashboard/services"    replace />} />
                  <Route path="/real-estate" element={<Navigate to="/dashboard/real-estate" replace />} />
                  <Route path="/transport"   element={<Navigate to="/dashboard/transport"   replace />} />
                  <Route path="/events"      element={<Navigate to="/dashboard/events"      replace />} />
                  <Route path="/settings"    element={<Navigate to="/dashboard/settings"    replace />} />

                  <Route path="*" element={<NotFound />} />
                </Routes>
              </AnimatePresence>
              <SellerCompareBar />
            </TooltipProvider>
          </div>
        </SidebarProvider>
        </SellerCompareProvider>
        </PriceAlertProvider>
        </RecentlyViewedProvider>
        </ReviewsProvider>
        </SavedProvider>
        </UserListingsProvider>
        </ChatProvider>
      </BrowserRouter>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
