import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { cryptoAPI } from '../services/api.js';
import Header from '../components/layout/Header.jsx';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');
    
    const [formData, setFormData] = useState({
        name: '',
        symbol: '',
        price: '',
        image: '',
        priceChange24h: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            await cryptoAPI.addCrypto({
                ...formData,
                price: Number(formData.price),
                priceChange24h: Number(formData.priceChange24h)
            });
            setSuccess(`Successfully added ${formData.name}!`);
            setFormData({ name: '', symbol: '', price: '', image: '', priceChange24h: '' });
        } catch (err) {
            setError(err.message || 'Failed to add cryptocurrency');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-gray-5">
            <Header />
            <main className="flex-1 flex flex-col items-center p-8">
                <div className="w-full max-w-2xl bg-white rounded-2xl border border-gray-10 p-8 shadow-sm mt-8">
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-3xl font-bold text-gray-100">Add New Cryptocurrency</h1>
                        <button onClick={() => navigate('/dashboard')} className="text-blue-60 hover:underline">Back to Profile</button>
                    </div>

                    {error && <div className="mb-4 p-4 bg-red-50 text-red-600 rounded-lg">{error}</div>}
                    {success && <div className="mb-4 p-4 bg-green-50 text-green-600 rounded-lg">{success}</div>}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-100 mb-1">Name</label>
                            <input 
                                required type="text" name="name" value={formData.name} onChange={handleChange}
                                placeholder="e.g. Bitcoin"
                                className="w-full h-12 px-4 rounded-xl bg-white border border-gray-20 text-gray-100 outline-none focus:border-blue-60"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-100 mb-1">Symbol</label>
                            <input 
                                required type="text" name="symbol" value={formData.symbol} onChange={handleChange}
                                placeholder="e.g. BTC"
                                className="w-full h-12 px-4 rounded-xl bg-white border border-gray-20 text-gray-100 outline-none focus:border-blue-60 uppercase"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-100 mb-1">Price (USD)</label>
                            <input 
                                required type="number" step="any" name="price" value={formData.price} onChange={handleChange}
                                placeholder="e.g. 65000"
                                className="w-full h-12 px-4 rounded-xl bg-white border border-gray-20 text-gray-100 outline-none focus:border-blue-60"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-100 mb-1">24h Change (%)</label>
                            <input 
                                required type="number" step="any" name="priceChange24h" value={formData.priceChange24h} onChange={handleChange}
                                placeholder="e.g. 2.5 or -1.2"
                                className="w-full h-12 px-4 rounded-xl bg-white border border-gray-20 text-gray-100 outline-none focus:border-blue-60"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-100 mb-1">Image URL</label>
                            <input 
                                required type="url" name="image" value={formData.image} onChange={handleChange}
                                placeholder="https://example.com/icon.png"
                                className="w-full h-12 px-4 rounded-xl bg-white border border-gray-20 text-gray-100 outline-none focus:border-blue-60"
                            />
                        </div>

                        <button 
                            type="submit" 
                            disabled={loading}
                            className="w-full h-14 bg-blue-60 hover:bg-blue-70 text-white font-semibold rounded-xl transition-colors mt-6 disabled:opacity-50"
                        >
                            {loading ? 'Adding...' : 'Add Cryptocurrency'}
                        </button>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
