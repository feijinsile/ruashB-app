import React, { useState } from 'react';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Profile from './pages/Profile';
import Sell from './pages/Sell';
import Buy from './pages/Buy';
import Layout from './components/Layout';
import { Hammer, Wallet } from 'lucide-react';

const PlaceholderPage = ({ title, icon: Icon, activeTab, onNavigate }) => (
    <Layout activeTab={activeTab} onNavigate={onNavigate}>
        <div className="h-[80vh] flex flex-col items-center justify-center p-6 text-center opacity-50">
            <Icon className="w-16 h-16 mb-4 text-rushb-gold" />
            <h2 className="text-xl font-bold mb-2">{title}</h2>
            <p className="text-sm text-gray-400">功能功能开发中 (Under Development)</p>
        </div>
    </Layout>
);

function App() {
    const [currentRoute, setCurrentRoute] = useState('home');
    const [selectedSkin, setSelectedSkin] = useState(null);

    const navigate = (route, params = null) => {
        if (route === 'detail' && params) {
            setSelectedSkin(params);
        }
        setCurrentRoute(route);
    };

    return (
        <div className="bg-black min-h-screen flex justify-center selection:bg-rushb-gold selection:text-black">
            <div className="w-full max-w-md bg-rushb-black shadow-2xl min-h-screen border-x border-white/5">
                {currentRoute === 'home' && <Home onNavigate={navigate} />}
                {currentRoute === 'buy' && <Buy onNavigate={navigate} />}
                {currentRoute === 'sell' && <Sell onNavigate={navigate} />}
                {currentRoute === 'profile' && <Profile onNavigate={navigate} />}
                {currentRoute === 'detail' && <ProductDetail skin={selectedSkin} onBack={() => navigate('home')} />}
            </div>
        </div>
    );
}

export default App;
