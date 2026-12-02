import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import DetachGuardianPrivacyPolicy from "./pages/DetachGuardianPrivacyPolicy";
import Terms from "./pages/Terms";
import Contact from "./pages/Contact";
import Shop from "./pages/Shop";
import DetachFaq from "./pages/DetachFaq";
import NotFound from "./pages/NotFound";
import Unsubscribe from "./pages/Unsubscribe";
import ParentalControlsIphone from "./pages/ParentalControlsIphone";
import AppleScreenTimeComparison from "./pages/AppleScreenTimeComparison";
import GuardianBlog from "./pages/GuardianBlog";
import GuardianBlogPost from "./pages/GuardianBlogPost";
import SetupGuide from "./pages/SetupGuide";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/blog" element={<GuardianBlog />} />
          <Route path="/blog/:slug" element={<GuardianBlogPost />} />
          <Route path="/parental-controls-iphone" element={<ParentalControlsIphone />} />
          <Route path="/setup" element={<SetupGuide />} />
          <Route path="/vs/apple-screen-time" element={<AppleScreenTimeComparison />} />
          <Route path="/guardian-faq" element={<DetachFaq />} />
          <Route path="/privacy-policy" element={<DetachGuardianPrivacyPolicy />} />
          <Route path="/detach-faq" element={<DetachFaq />} />
          <Route path="/detach-guardian-privacy-policy" element={<DetachGuardianPrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/unsubscribe" element={<Unsubscribe />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
