import React from 'react';
import Layout from '../components/Layout';
import SkinCard from '../components/SkinCard';
import { Search, Filter, Flame } from 'lucide-react';

const MOCK_SKINS = [
    { id: 1, name: 'AK-47 | Asiimov', float: '0.1834', price: 899, image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV092lnYmGmOHLPr7Vn35c18lwmO7Eu4ih2Q22qRE9Mm2iJNeQJgM7NVrWrFPrw-bvg5W9vszNzHNg7CIq4S7ZyxGygx0dM8I5F_2X/360fx360f', stickers: [], isStatTrak: true },
    { id: 2, name: 'AWP | Dragon Lore', float: '0.0142', price: 45000, image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAR17PLfYQJD_9W7m5a0n_L1JaKfzzoGuJJ02e2W8d6m2gztr0M5NmjyIIeXelA9YQ7VrFm9xL3ngpC56cycn3p9-n51DCwdFA/360fx360f', stickers: ['https://steamcdn-a.akamaihd.net/steamcommunity/public/images/apps/730/62d84742f36070773d278788390b3b448b11a540.png'], isStatTrak: false },
    { id: 3, name: 'Karambit | Doppler (Phase 2)', float: '0.0091', price: 6800, image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpovbSsLQJfxPrMfipP7dezhr-DjsjwMqvum25V4dB8xLvH9o-j0Ffi-EJsZjz0IdCSJgU9N1jXqVW6lO_v0ZTttZ_BwHUxsyIn4X_D30vgke50pA/360fx360f', stickers: [], isStatTrak: false },
    { id: 4, name: 'M4A4 | Howl', float: '0.1205', price: 28500, image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpou-6kejhjxszFJTwW09Klm7-HnvD8J_WAz2lV7cAh3L_Xrtjw2gXnqBBlY2v1dY6QdQY3YArQ_ATsx-26g8O9vMmcwHdigCRw7XyLmQv330_5tL6xTw/360fx360f', stickers: ['https://steamcdn-a.akamaihd.net/steamcommunity/public/images/apps/730/8d8bb31985a95f9d14a51d9e2c6082c57805d2c8.png'], isStatTrak: true },
];

export default function Home({ onNavigate }) {
    return (
        <Layout activeTab="home" onNavigate={onNavigate}>
            {/* Search Header */}
            <div className="px-6 py-4">
                <div className="relative">
                    <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-500" />
                    <input
                        type="text"
                        placeholder="搜索皮肤..."
                        className="w-full bg-rushb-dark border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-rushb-gold/50"
                    />
                </div>
            </div>

            {/* Hero Banner */}
            <div className="px-6 pt-2 pb-4">
                <div className="h-40 rounded-2xl bg-gradient-to-r from-yellow-600 to-yellow-800 relative overflow-hidden flex items-center shadow-lg">
                    <div className="absolute inset-0 bg-[url('https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAR17PLfYQJD_9W7m5a0n_L1JaKfzzoGuJJ02e2W8d6m2gztr0M5NmjyIIeXelA9YQ7VrFm9xL3ngpC56cycn3p9-n51DCwdFA/360fx360f')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
                    <div className="relative z-10 px-6">
                        <div className="text-xs font-bold text-yellow-200 mb-1 uppercase tracking-wider">重大活动</div>
                        <h2 className="text-2xl font-black italic uppercase leading-none mb-2">激流大行动<br />Operation Riptide</h2>
                        <button className="bg-white text-black text-xs font-bold px-4 py-2 rounded-full shadow-md active:scale-95 transition-transform">
                            查看收藏品
                        </button>
                    </div>
                </div>
            </div>

            {/* Categories */}
            <div className="flex gap-3 overflow-x-auto px-6 pb-2 scrollbar-hide">
                {['推荐', '步枪', '狙击枪', '匕首', '手套', '探员', '印花', '杂项'].map((cat, i) => (
                    <button
                        key={cat}
                        className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-bold transition-all border ${i === 0 ? 'bg-rushb-gold border-rushb-gold text-black' : 'bg-white/5 border-white/5 text-gray-400 hover:text-white hover:bg-white/10'}`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Live Feed Ticker */}
            <div className="px-6 py-4">
                <div className="bg-white/5 rounded-lg p-2.5 flex items-center gap-3 border border-white/5 overflow-hidden">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shrink-0"></div>
                    <div className="text-xs text-gray-400 whitespace-nowrap flex gap-4 animate-marquee">
                        <span><span className="text-white font-bold">User883</span> 上架了 <span className="text-rushb-gold">蝴蝶刀 (★)</span> 价格 ¥8,900</span>
                        <span><span className="text-white font-bold">S1mple_Fan</span> 购买了 <span className="text-rushb-gold">AK-47 | 二西莫夫</span></span>
                        <span><span className="text-white font-bold">KennyS</span> 出售了 <span className="text-rushb-gold">AWP | 巨龙传说</span></span>
                    </div>
                </div>
            </div>

            {/* Featured Section */}
            <div className="px-6 mt-2 mb-3 flex items-center justify-between">
                <h2 className="text-lg font-bold flex items-center gap-2">
                    <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
                    热门交易 <span className="text-[10px] bg-red-500 text-white px-1.5 py-0.5 rounded ml-1">-25%</span>
                </h2>
                <span className="text-xs text-rushb-gold font-medium">查看全部</span>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-2 gap-3 px-4 pb-24">
                {MOCK_SKINS.concat(MOCK_SKINS).map((skin, idx) => (
                    <SkinCard
                        key={`${skin.id}-${idx}`}
                        {...skin}
                        onClick={() => onNavigate('detail', skin)}
                    />
                ))}
            </div>
        </Layout>
    );
}
