
import React from 'react';
import { HashRouter, Routes, Route, Outlet } from 'react-router-dom';
import { DataProvider } from './contexts/DataContext';

import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import HomePage from './pages/HomePage';
import ReferentialDataPage from './pages/ReferentialDataPage';
import OrderEntryPage from './pages/OrderEntryPage';
import TransportExecutionPage from './pages/TransportExecutionPage';
import TrackingPage from './pages/TrackingPage';
import ConsultationPage from './pages/ConsultationPage';
import AnalyticsPage from './pages/AnalyticsPage';
import HelpPage from './pages/HelpPage';

const Layout: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen font-sans text-gray-900 dark:text-gray-100">
            <Header />
            <div className="flex flex-1">
                <Navbar />
                <main className="flex-1 p-6 bg-gray-100 dark:bg-gray-900 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
            <Footer />
        </div>
    );
}

function App() {
  return (
    <DataProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="referentiels" element={<ReferentialDataPage />} />
            <Route path="saisie-commande" element={<OrderEntryPage />} />
            <Route path="saisie-realisation" element={<TransportExecutionPage />} />
            <Route path="suivi" element={<TrackingPage />} />
            <Route path="consultation" element={<ConsultationPage />} />
            <Route path="analyse" element={<AnalyticsPage />} />
            <Route path="aide" element={<HelpPage />} />
          </Route>
        </Routes>
      </HashRouter>
    </DataProvider>
  );
}

export default App;
