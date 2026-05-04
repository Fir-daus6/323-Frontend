import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api.js';
import Header from '../components/layout/Header.jsx';
import Footer from '../components/layout/Footer.jsx';

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const data = await authAPI.getProfile();
                setUser(data.user);
            } catch (err) {
                setError(err.message);
                navigate('/signin', { replace: true });
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [navigate]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="w-10 h-10 border-4 border-blue-60 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (error) {
        return <div className="text-center p-10 text-red-500">Error loading profile: {error}</div>;
    }

    return (
        <div className="min-h-screen flex flex-col bg-gray-5">
            <Header />
            <main className="flex-1 flex flex-col items-center p-8">
                <div className="w-full max-w-4xl bg-white rounded-2xl border border-gray-10 p-8 shadow-sm mt-8">
                    <h1 className="text-3xl font-bold text-gray-100 mb-6">Welcome, {user?.name}!</h1>
                    
                    <div className="space-y-4">
                        <div className="p-4 bg-gray-5 rounded-xl border border-gray-10">
                            <h2 className="text-sm font-semibold text-gray-60 uppercase tracking-wider mb-1">Email</h2>
                            <p className="text-lg text-gray-100">{user?.email}</p>
                        </div>
                        
                        <div className="p-4 bg-gray-5 rounded-xl border border-gray-10">
                            <h2 className="text-sm font-semibold text-gray-60 uppercase tracking-wider mb-1">Account ID</h2>
                            <p className="text-lg text-gray-100 font-mono text-sm">{user?._id}</p>
                        </div>
                    </div>

                    <div className="mt-8 flex gap-4">
                        <button 
                            onClick={() => navigate('/admin')}
                            className="px-6 py-3 bg-blue-60 hover:bg-blue-70 text-white font-semibold rounded-xl transition-colors"
                        >
                            Admin Dashboard (Add Crypto)
                        </button>
                        <button 
                            onClick={() => {
                                // For demo purposes, just clear cookies or redirect to sign in
                                document.cookie = "jwt=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
                                navigate('/signin', { replace: true });
                            }}
                            className="px-6 py-3 bg-gray-10 hover:bg-gray-20 text-gray-100 font-semibold rounded-xl transition-colors"
                        >
                            Sign Out
                        </button>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Dashboard;
