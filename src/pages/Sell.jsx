import React, { useState } from 'react';
import Layout from '../components/Layout';
import { Search, Filter, SlidersHorizontal, Tag, CheckCircle2 } from 'lucide-react';

export default function Sell({ onNavigate }) {
    const [selectedItems, setSelectedItems] = useState([]);
    const [showPricing, setShowPricing] = useState(false);

    // Mock Inventory Data
    const inventory = [
        { id: 101, name: 'AK-47 | Redline', weapon: 'AK-47', skin: 'Redline', float: '0.2315', image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV092lnYmGmOHLPr7Vn35c18lwmO7Eu4ih2Q22qRE9Mm2iJNeQJgM7NVrWrFPrw-bvg5W9vszNzHNg7CIq4S7ZyxGygx0dM8I5F_2X/360fx360f', price: 125, tradeable: true },
        { id: 102, name: 'AWP | Asiimov', weapon: 'AWP', skin: 'Asiimov', float: '0.5402', image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAZt7PLfYQJS7c27h7-HnvD8J_WElT8Gu513j-rN8YXz3Fbt_0c4Ym_xIdTGcVU9MguEqVm9wO_ngpC8v5_Kzndj7CQn4XyLzkS00wYMMLLs8t5WjA/360fx360f', price: 450, tradeable: true },
        { id: 103, name: 'Glock-18 | Fade', weapon: 'Glock-18', skin: 'Fade', float: '0.0123', image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgposbaqKAxf0v73efTH9eO7q4aOg8j2Pr7Vn35c18lwmO7Eu4qm0QXh_FE9Nm2icY6WclRrZw3T-VO2w-u5gZDuuZvJmyR9-n51YwGR-68/360fx360f', price: 8500, tradeable: false },
        { id: 104, name: 'M4A4 | Howl', weapon: 'M4A4', skin: 'Howl', float: '0.1501', image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpou-6kejhjxszFJTwW09izh4-HnvD8J_WElT8Gu513j-rN8YXz3Fbt_0c4Ym_xIdTGcVU9MguEqVm9wO_ngpC8v5_Kzndj7CQn4XyLzkS00wYMMLLs8t5WjA/360fx360f', price: 22000, tradeable: true },
        { id: 105, name: 'Desert Eagle | Blaze', weapon: 'Desert Eagle', skin: 'Blaze', float: '0.0089', image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgposr-kLzl03_63H6RP5c6xh7-Ym_L6J6jummJW4NE_3rnHpdujjgK28kU4MWz0LNSQJgM_YljRrFPrx-3og5Xu6ZzMzHpi6yRz43uMm0DmgHBPubR5gD0J/360fx360f', price: 3200, tradeable: true },
        { id: 106, name: 'Butterfly Knife | Doppler', weapon: 'Butterfly Knife', skin: 'Doppler', float: '0.0231', image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpovbSsLwJa4Pz8eTxQ09m4k4q0m_7zO6_ummpD78A_3LGWrYn33wbjqRE9Mm_xJoXEcQc9YwuEq1e7l-3ph5C-u5zPynp9-n51r_v9pD8/360fx360f', price: 15600, tradeable: true },
    ];

    const toggleSelect = (id) => {
        if (selectedItems.includes(id)) {
            setSelectedItems(selectedItems.filter(i => i !== id));
        } else {
            setSelectedItems([...selectedItems, id]);
        }
    };

    const totalValue = inventory
        .filter(i => selectedItems.includes(i.id))
        .reduce((sum, i) => sum + i.price, 0);

    return (
        <Layout activeTab="sell" onNavigate={onNavigate}>
            {/* Header */}
            <div className="sticky top-0 z-20 bg-rushb-black/80 backdrop-blur-md pt-12 pb-4 px-4 border-b border-white/5">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-2xl font-bold text-white">我的库存 <span className="text-rushb-gold text-sm font-normal ml-1">({inventory.length})</span></h1>
                    <button className="bg-white/10 p-2 rounded-full border border-white/10">
                        <SlidersHorizontal className="w-5 h-5 text-gray-400" />
                    </button>
                </div>

                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                        type="text"
                        placeholder="搜索饰品..."
                        className="w-full bg-black/20 text-sm text-white pl-10 pr-4 py-2.5 rounded-xl border border-white/10 focus:border-rushb-gold/50 outline-none"
                    />
                </div>
            </div>

            {/* Inventory Grid */}
            <div className="p-4 grid grid-cols-2 gap-3 pb-24">
                {inventory.map(item => {
                    const isSelected = selectedItems.includes(item.id);
                    return (
                        <div
                            key={item.id}
                            onClick={() => item.tradeable && toggleSelect(item.id)}
                            className={`
                        relative bg-white/5 rounded-xl p-3 border transition-all duration-200
                        ${isSelected ? 'border-rushb-gold bg-rushb-gold/5' : 'border-white/5 active:bg-white/10'}
                        ${!item.tradeable ? 'opacity-50 grayscale' : ''}
                    `}
                        >
                            {/* Selection Checkbox */}
                            {item.tradeable && (
                                <div className={`absolute top-2 right-2 w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${isSelected ? 'bg-rushb-gold border-rushb-gold' : 'border-gray-500'}`}>
                                    {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-black" />}
                                </div>
                            )}

                            {!item.tradeable && (
                                <div className="absolute top-2 right-2 bg-red-500/20 text-red-500 text-[10px] px-1.5 py-0.5 rounded border border-red-500/30">
                                    冷却中
                                </div>
                            )}

                            <img src={item.image} alt={item.name} className="w-full h-24 object-contain my-2" />

                            <div className="space-y-1">
                                <div className="font-bold text-sm truncate">{item.weapon}</div>
                                <div className="text-xs text-gray-400 truncate">{item.skin}</div>
                                <div className="flex justify-between items-center mt-2">
                                    <span className="text-xs bg-white/10 px-1.5 rounded text-gray-300">
                                        {item.float}
                                    </span>
                                    <span className="font-mono font-bold text-rushb-gold text-sm">
                                        ¥{item.price}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Bottom Action Bar */}
            {selectedItems.length > 0 && !showPricing && (
                <div className="fixed bottom-[85px] left-0 right-0 max-w-md mx-auto p-4 z-50">
                    <div className="bg-rushb-gray/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl flex justify-between items-center">
                        <div>
                            <div className="text-xs text-gray-400">已选 {selectedItems.length} 件</div>
                            <div className="text-xl font-bold font-mono text-white">
                                参考总价 <span className="text-rushb-gold">¥{totalValue}</span>
                            </div>
                        </div>
                        <button
                            onClick={() => setShowPricing(true)}
                            className="bg-rushb-gold text-black font-bold px-8 py-3 rounded-xl shadow-[0_0_15px_-3px_rgba(234,179,8,0.4)] active:scale-95 transition-transform"
                        >
                            去定价
                        </button>
                    </div>
                </div>
            )}

            {/* Pricing Modal */}
            {showPricing && (
                <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/80 backdrop-blur-sm">
                    <div className="w-full max-w-md bg-rushb-black rounded-t-3xl border-t border-white/10 p-6 animate-in slide-in-from-bottom duration-300">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold">上架定价</h2>
                            <button onClick={() => setShowPricing(false)} className="text-gray-400 hover:text-white">取消</button>
                        </div>

                        <div className="space-y-4 max-h-[50vh] overflow-y-auto mb-6">
                            {inventory.filter(i => selectedItems.includes(i.id)).map(item => (
                                <div key={item.id} className="bg-white/5 rounded-xl p-3 flex items-center gap-3 border border-white/5">
                                    <img src={item.image} className="w-16 h-12 object-contain" />
                                    <div className="flex-1">
                                        <div className="text-sm font-bold truncate">{item.weapon} | {item.skin}</div>
                                        <div className="text-xs text-gray-400">参考价: ¥{item.price}</div>
                                    </div>
                                    <div className="flex items-center gap-2 bg-black/40 rounded-lg border border-white/10 px-3 py-2 w-32">
                                        <span className="text-gray-500 text-sm">¥</span>
                                        <input
                                            type="number"
                                            defaultValue={item.price}
                                            className="w-full bg-transparent text-white font-mono font-bold text-right outline-none"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-white/5 rounded-xl p-4 mb-4 space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-400">商品总价</span>
                                <span className="font-mono text-white">¥{totalValue}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-400">手续费 (2.5%)</span>
                                <span className="font-mono text-red-400">-¥{(totalValue * 0.025).toFixed(2)}</span>
                            </div>
                            <div className="border-t border-white/10 pt-2 flex justify-between items-center">
                                <span className="font-bold text-white">预计到手</span>
                                <span className="font-mono font-bold text-2xl text-rushb-gold">¥{(totalValue * 0.975).toFixed(2)}</span>
                            </div>
                        </div>

                        <button
                            onClick={() => {
                                setShowPricing(false);
                                setSelectedItems([]);
                                alert('上架成功！');
                            }}
                            className="w-full bg-rushb-gold text-black font-bold py-4 rounded-xl shadow-[0_0_20px_-5px_rgba(234,179,8,0.5)] active:scale-95 transition-transform"
                        >
                            确认上架
                        </button>
                    </div>
                </div>
            )}
        </Layout>
    );
}
