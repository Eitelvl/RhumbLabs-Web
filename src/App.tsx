/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AboutPage from './pages/AboutPage';
import LegalPage from './pages/LegalPage';
import LegalDocPage from './pages/LegalDocPage';
import ContactPage from './pages/ContactPage';
import ProductsPage from './pages/ProductsPage';
import RhumbNavPage from './pages/RhumbNavPage';
import PogoPage from './pages/PogoPage';
import RhumbIdPage from './pages/RhumbIdPage';
import CaptaPage from './pages/CaptaPage';
import ArisPage from './pages/ArisPage';
import QuadronPage from './pages/QuadronPage';
import PogoDeleteAccountPage from './pages/PogoDeleteAccountPage';
import RhumbNavDeleteAccountPage from './pages/RhumbNavDeleteAccountPage';
import DeleteAccountPage from './pages/DeleteAccountPage';
import CaptaDeleteAccountPage from './pages/CaptaDeleteAccountPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import ScrollToTop from './components/ScrollToTop';
import { LanguageProvider } from './context/LanguageContext';

export default function App() {
  const basename = import.meta.env.BASE_URL || '/';

  return (
    <BrowserRouter basename={basename === '/' ? undefined : basename}>
      <LanguageProvider>
        <ScrollToTop />
        <div className="site-frame">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/legal" element={<LegalPage />} />
            <Route path="/legal/*" element={<LegalDocPage />} />
            <Route path="/static-legal/*" element={<LegalDocPage />} />
            <Route path="/pogo/privacy" element={<LegalDocPage />} />
            <Route path="/pogo/privacy-policy" element={<LegalDocPage />} />
            <Route path="/pogo/terms" element={<LegalDocPage />} />
            <Route path="/pogo/terms-of-use" element={<LegalDocPage />} />
            <Route path="/rhumbnav/privacy" element={<LegalDocPage />} />
            <Route path="/rhumbnav/privacy-policy" element={<LegalDocPage />} />
            <Route path="/rhumbnav/terms" element={<LegalDocPage />} />
            <Route path="/rhumbnav/terms-of-use" element={<LegalDocPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/support" element={<ContactPage />} />
            <Route path="/rhumbnav" element={<RhumbNavPage />} />
            <Route path="/yahoraque/delete-account" element={<LegalDocPage />} />
            <Route path="/rhumbnav/delete-account" element={<RhumbNavDeleteAccountPage />} />
            <Route path="/rhumbnav-delete-account" element={<RhumbNavDeleteAccountPage />} />
            <Route path="/pogo" element={<PogoPage />} />
            <Route path="/rhumbid" element={<RhumbIdPage />} />
            <Route path="/capta" element={<CaptaPage />} />
            <Route path="/aris" element={<ArisPage />} />
            <Route path="/quadron" element={<QuadronPage />} />
            <Route path="/quadron/delete-account" element={<LegalDocPage />} />
            <Route path="/aris/privacy" element={<LegalDocPage />} />
            <Route path="/aris/privacy-policy" element={<LegalDocPage />} />
            <Route path="/aris/terms" element={<LegalDocPage />} />
            <Route path="/aris/terms-of-use" element={<LegalDocPage />} />
            <Route path="/aris/third-party-notices" element={<LegalDocPage />} />
            <Route path="/capta/delete-account" element={<CaptaDeleteAccountPage />} />
            <Route path="/legal/capta/delete-account" element={<CaptaDeleteAccountPage />} />
            <Route path="/static-legal/capta/delete-account" element={<CaptaDeleteAccountPage />} />
            <Route path="/pogo/delete-account" element={<PogoDeleteAccountPage />} />
            <Route path="/pogo-delete-account" element={<PogoDeleteAccountPage />} />
            <Route path="/delete-account" element={<DeleteAccountPage />} />
            <Route path="/data-deletion" element={<DeleteAccountPage />} />
          </Routes>
        </div>
      </LanguageProvider>
    </BrowserRouter>
  );
}
