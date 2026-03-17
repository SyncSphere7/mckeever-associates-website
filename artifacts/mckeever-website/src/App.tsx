import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Services from "./pages/Services";
import CompanyRegistration from "./pages/CompanyRegistration";
import URATax from "./pages/URATax";
import KCCALicences from "./pages/KCCALicences";
import About from "./pages/About";
import FAQsPage from "./pages/FAQs";
import Resources from "./pages/Resources";
import ArticlePage from "./pages/ArticlePage";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<Services />} />
          <Route path="/company-registration" element={<CompanyRegistration />} />
          <Route path="/ura-tax" element={<URATax />} />
          <Route path="/kcca-licences" element={<KCCALicences />} />
          <Route path="/about" element={<About />} />
          <Route path="/faqs" element={<FAQsPage />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/:slug" element={<ArticlePage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
