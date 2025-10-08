import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import SimpleWorkingHomePage from './components/SimpleWorkingHomePage';
import QSiMapPage from './components/QSiMapPage';
import QueerIntelligencePage from './components/QueerIntelligencePage';
import EnhancedAIAgentsPage from './components/EnhancedAIAgentsPage';
import JaneGoodallMemorial from './components/JaneGoodallMemorial';
import EnterprisePage from './components/EnterprisePage';
import ContactPage from './components/ContactPage';
import AboutPage from './components/AboutPage';
import CareersPage from './components/CareersPage';
import ResourcesPage from './components/ResourcesPage';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';
import TermsOfServicePage from './components/TermsOfServicePage';
import ZKDemoPage from './components/ZKDemoPage';
import './index.css';

function App() {
  return (
    <HelmetProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<SimpleWorkingHomePage />} />
            <Route path="/qsi-map" element={<QSiMapPage />} />
            <Route path="/queer-intelligence" element={<QueerIntelligencePage />} />
            <Route path="/ai-agents" element={<EnhancedAIAgentsPage />} />
            <Route path="/jane-goodall-memorial" element={<JaneGoodallMemorial />} />
            <Route path="/enterprise" element={<EnterprisePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-of-service" element={<TermsOfServicePage />} />
            <Route path="/zk-demo" element={<ZKDemoPage />} />
          </Routes>
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
