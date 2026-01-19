import React from 'react';
import Layout from '../components/Layout';
import { Search, Plus, TrendingUp, Clock, AlertCircle } from 'lucide-react';

export default function Buy({ onNavigate }) {
    // Mock Buy Orders
    const buyOrders = [
        { id: 1, name: 'AK-47 | Fire Serpent', skin: 'Fire Serpent', price: 3200, count: 1, filled: 0, image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV092lnYmGmOHLPr7Vn35c18lwmO7Eu4ih2Q22qRE9Mm2iJNeQJgM7NVrWrFPrw-bvg5W9vszNzHNg7CIq4S7ZyxGygx0dM8I5F_2X/360fx360f' },
        { id: 2, name: 'Glove Case', skin: 'Case', price: 28.5, count: 100, filled: 34, image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpovbSsLwJa4Pz8eTxQ09m4k4q0m_7zO6_ummpD78A_3LGWrYn33wbjqRE9Mm_xJoXEcQc9YwuEq1e7l-3ph5C-u5zPynp9-n51r_v9pD8/360fx360f' },
    ];

    const recommendations = [
        { id: 101, name: 'AWP | Dragon Lore', price: 125000, change: '+2.5%' },
        { id: 102, name: 'M9 Bayonet | Doppler', price: 8500, change: '+1.2%' },
        { id: 103, name: 'Sport Gloves | Vice', price: 15400, change: '-0.8%' },
    ];

    return (
        <Layout activeTab="buy" onNavigate={onNavigate}>
            {/* Header */}
            <div className="sticky top-0 z-20 bg-rushb-black/80 backdrop-blur-md pt-12 pb-4 px-4 border-b border-white/5">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-white">我的求购 <span className="text-rushb-gold text-sm font-normal ml-1">({buyOrders.length})</span></h1>
                    <button className="bg-rushb-gold text-black px-3 py-1.5 rounded-lg text-sm font-bold flex items-center gap-1 active:scale-95 transition-transform">
                        <Plus className="w-4 h-4" />
                        发布求购
                    </button>
                </div>

                {/* Stats */}
                <div className="bg-white/5 rounded-xl p-4 flex justify-between items-center border border-white/5">
                    <div>
                        <div className="text-xs text-gray-400 mb-1">求购冻结资金 (RMB)</div>
                        <div className="text-2xl font-mono font-bold text-white">¥ 6,050.00</div>
                    </div>
                    <div className="text-right">
                        <div className="text-xs text-gray-400 mb-1">今日成交</div>
                        <div className="text-lg font-mono font-bold text-green-400">12 <span className="text-xs font-normal text-gray-500">件</span></div>
                    </div>
                </div>
            </div>

            {/* Active Orders List */}
            <div className="px-4 py-6">
                <h2 className="text-sm font-bold text-gray-400 mb-4 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    进行中订单
                </h2>
                <div className="space-y-3">
                    {buyOrders.map(order => (
                        <div key={order.id} className="bg-white/5 rounded-xl p-3 border border-white/5 flex gap-3">
                            <div className="relative">
                                <img src={order.image} className="w-16 h-16 object-contain bg-black/20 rounded-lg p-1" />
                                <div className="absolute top-0 right-0 bg-rushb-gold text-black text-[10px] font-bold px-1 rounded-bl-lg rounded-tr-lg">
                                    自动收货
                                </div>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="font-bold text-sm truncate text-white mb-1">{order.name}</div>
                                <div className="flex items-center gap-2 text-xs text-gray-400">
                                    <span>求购价: <span className="text-rushb-gold font-mono">¥{order.price}</span></span>
                                    <span>数量: {order.filled}/{order.count}</span>
                                </div>
                                {/* Progress Bar */}
                                <div className="h-1.5 bg-gray-700 rounded-full mt-3 overflow-hidden">
                                    <div
                                        className="h-full bg-rushb-gold transition-all duration-500"
                                        style={{ width: `${(order.filled / order.count) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Recommendations */}
            <div className="px-4 mb-24">
                <h2 className="text-sm font-bold text-gray-400 mb-4 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    热门求购榜
                </h2>
                <div className="grid grid-cols-1 gap-3">
                    {recommendations.map((item, i) => (
                        <div key={item.id} className="flex items-center justify-between bg-white/5 p-3 rounded-xl border border-white/5 active:bg-white/10 transition-colors">
                            <div className="flex items-center gap-3">
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? 'bg-yellow-500 text-black' : i === 1 ? 'bg-gray-400 text-black' : 'bg-orange-700 text-white'}`}>
                                    {i + 1}
                                </div>
                                <div className="text-sm font-bold text-gray-200">{item.name}</div>
                            </div>
                            <div className="text-right">
                                <div className="font-mono text-sm text-white">¥{item.price}</div>
                                <div className={`text-[10px] ${item.change.startsWith('+') ? 'text-red-400' : 'text-green-400'}`}>
                                    {item.change}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </Layout>
    );
}
