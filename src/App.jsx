import { Routes, Route } from 'react-router-dom';
import { useState, useEffect, lazy, Suspense } from 'react';

import Loader from './components/common/Loader.jsx';
import WarningBanner from './components/layout/WarningBanner.jsx';
import FooterDisclaimer from './components/layout/FooterDisclaimer.jsx';

// Lazy load pages for performance
const Home = lazy(() => import('./pages/Home.jsx'));
const SignIn = lazy(() => import('./pages/SignIn.jsx'));
const SignUp = lazy(() => import('./pages/SignUp.jsx'));
const AccountTypeSelect = lazy(() => import('./pages/AccountTypeSelect.jsx'));
const Explore = lazy(() => import('./pages/Explore'));
const MarketStats = lazy(() => import('./pages/MarketStats.jsx'));
const Learn = lazy(() => import('./pages/Learn.jsx'));
const CryptoBasics = lazy(() => import('./pages/CryptoBasics.jsx'));
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard.jsx'));

const App = () => {

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1800);
        return () => clearTimeout(timer);
    }, []);

    if (loading) return <Loader />;

    return (
        <div className="flex flex-col min-h-screen">
            <WarningBanner />
            <main className="flex-1 flex flex-col relative">
                <Suspense fallback={<Loader />}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/explore" element={<Explore />} />
                        <Route path="/market-stats" element={<MarketStats />} />
                        <Route path="/signin" element={<SignIn />} />
                        <Route path="/account-type" element={<AccountTypeSelect />} />
                        <Route path="/signup" element={<SignUp />} />
                        <Route path="/learn" element={<Learn />} />
                        <Route path="/learn/crypto-basics" element={<CryptoBasics />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/admin" element={<AdminDashboard />} />
                    </Routes>
                </Suspense>
            </main>
            <FooterDisclaimer />
        </div>
    )
}

export default App;