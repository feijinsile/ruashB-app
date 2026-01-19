import React from 'react';
import { ArrowLeft, Share2, ShieldCheck, Box } from 'lucide-react';
import PriceChart from '../components/PriceChart';

export default function ProductDetail({ skin, onBack }) {
    if (!skin) return null;

    // Mock data for 30-day price
    const generateMockData = () => {
        const data = [];
        let basePrice = skin.price;
        for (let i = 0; i < 30; i++) {
            const date = new Date();
            date.setDate(date.getDate() - (30 - i));
            const dateStr = `${date.getMonth() + 1}/${date.getDate()}`;

            const open = basePrice + (Math.random() - 0.5) * 50;
            const close = open + (Math.random() - 0.5) * 50;
            const low = Math.min(open, close) - Math.random() * 20;
            const high = Math.max(open, close) + Math.random() * 20;

            data.push({ date: dateStr, open: Math.round(open), close: Math.round(close), low: Math.round(low), high: Math.round(high) });
            basePrice = close;
        }
        return data;
    };

    const chartData = generateMockData();

    return (
        <div className="bg-rushb-black min-h-screen text-white pb-24 relative">
            {/* Header */}
            <div className="absolute top-0 left-0 right-0 z-10 flex justify-between items-center px-4 py-14">
                <button onClick={onBack} className="bg-black/40 backdrop-blur-md p-2 rounded-full border border-white/10 active:bg-white/10 transition-colors pointer-events-auto">
                    <ArrowLeft className="w-6 h-6" />
                </button>
                <div className="flex gap-3">
                    <button className="bg-black/40 backdrop-blur-md p-2 rounded-full border border-white/10 active:bg-white/10 transition-colors pointer-events-auto">
                        <Box className="w-6 h-6 text-rushb-gold" />
                    </button>
                    <button className="bg-black/40 backdrop-blur-md p-2 rounded-full border border-white/10 active:bg-white/10 transition-colors pointer-events-auto">
                        <Share2 className="w-6 h-6" />
                    </button>
                </div>
            </div>

            {/* Main Image Area */}
            <div className="h-[40vh] w-full flex items-center justify-center relative bg-gradient-to-b from-gray-800 to-rushb-black pt-10">
                <div className="absolute inset-0 opacity-10 bg-[url('https://design-system.service.gov.uk/img/patterns/background-pattern.png')]"></div>
                {/* Simple 3D Badge */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold border border-rushb-gold/30 text-rushb-gold flex items-center gap-2">
                    <Box className="w-3 h-3" />
                    3D 沉浸检视
                </div>
                <img src={skin.image} alt={skin.name} className="w-[85%] object-contain drop-shadow-2xl z-0 scale-125" />
            </div>

            {/* Content */}
            <div className="px-6 -mt-6 relative z-10">
                <div className="flex justify-between items-start mb-2">
                    <h1 className="text-2xl font-bold w-2/3 leading-tight">{skin.name}</h1>
                    <div className="text-right">
                        <div className="text-2xl font-mono font-bold text-rushb-gold">¥{skin.price.toLocaleString()}</div>
                        <div className="text-xs text-gray-400">参考价: ¥{(skin.price * 1.05).toFixed(0)}</div>
                    </div>
                </div>

                {/* Float Bar */}
                <div className="bg-gray-800 h-2 rounded-full mt-4 mb-2 relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-[20%] bg-blue-500"></div> {/* Factory New */}
                    <div className="absolute left-[20%] top-0 bottom-0 w-[20%] bg-green-500"></div> {/* Minimal Wear */}
                    <div className="absolute left-[40%] top-0 bottom-0 w-[25%] bg-yellow-500"></div> {/* Field Tested */}
                    <div className="absolute left-[65%] top-0 bottom-0 w-[20%] bg-orange-500"></div> {/* Well Worn */}
                    <div className="absolute left-[85%] top-0 bottom-0 w-[15%] bg-red-500"></div> {/* Battle Scarred */}

                    {/* Marker */}
                    <div className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_10px_rgba(255,255,255,1)] z-10" style={{ left: `${parseFloat(skin.float) * 100}%` }}></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 font-mono mb-6">
                    <span>磨损度: {skin.float}</span>
                    <span>世界排名: #432</span>
                </div>

                {/* 卖家信息 */}
                <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl mb-6 border border-white/5">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500"></div>
                    <div className="flex-1">
                        <div className="font-bold text-sm">专业饰品商_CN</div>
                        <div className="text-xs text-gray-400 flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3 text-green-400" />
                            已实名认证 • 1.2秒极速发货
                        </div>
                    </div>
                    <button className="text-xs bg-white/10 px-3 py-1.5 rounded-lg font-medium">私信</button>
                </div>

                {/* Chart */}
                <div className="mb-6">
                    <h3 className="text-sm font-bold text-gray-300 mb-3">价格走势 (30天)</h3>
                    <div className="bg-white/5 rounded-xl p-2 border border-white/5">
                        <PriceChart data={chartData} />
                    </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                        <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">图案模板 (Seed)</div>
                        <div className="text-white font-mono font-bold">412</div>
                    </div>
                    <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                        <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">收藏品系列 (Origin)</div>
                        <div className="text-white text-xs truncate">古堡激战收藏品</div>
                    </div>
                    <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                        <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">特殊概况 (Pattern)</div>
                        <div className="text-white text-xs">T1 蓝宝石</div>
                    </div>
                    <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                        <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">交易冷却 (Hold)</div>
                        <div className="text-white text-xs text-green-400">可立即交易</div>
                    </div>
                </div>

                {/* Stickers section if any */}
                {skin.stickers && skin.stickers.length > 0 && (
                    <div className="mb-6">
                        <h3 className="text-sm font-bold text-gray-300 mb-3 flex justify-between">
                            <span>连贴印花</span>
                            <span className="text-xs text-rushb-gold font-normal">印花总价值: ¥4,200</span>
                        </h3>
                        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                            {skin.stickers.map((s, i) => (
                                <div key={i} className="flex-shrink-0 w-20 flex flex-col items-center gap-2 bg-white/5 rounded-xl p-3 border border-white/5">
                                    <img src={s} alt="" className="w-10 h-10" />
                                    <span className="text-[10px] text-gray-400">0% 磨损</span>
                                </div>
                            ))}
                            <div className="flex-shrink-0 w-20 flex flex-col items-center justify-center gap-2 bg-white/5 rounded-xl p-3 border border-white/5 dashed border-dashed border-gray-600 opacity-50">
                                <span className="text-xl">+</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Similar Items */}
                <div className="mb-24 pt-6 border-t border-white/5">
                    <h3 className="text-sm font-bold text-gray-300 mb-4">相似饰品推荐</h3>
                    <div className="space-y-3">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="flex items-center gap-3 bg-white/5 p-2 pr-4 rounded-xl border border-white/5 active:bg-white/10 transition-colors">
                                <img src={skin.image} className="w-14 h-14 object-contain bg-black/20 rounded-lg p-1" />
                                <div className="flex-1">
                                    <div className="text-sm text-gray-200">磨损度: 0.{1834 + i * 123}</div>
                                    <div className="text-xs text-gray-500">2分钟前上架</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-sm font-bold font-mono text-white">¥{skin.price + i * 50}</div>
                                    <div className="text-[10px] text-gray-500">+{(0.5 * i).toFixed(1)}%</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Sticky Bottom Bar */}
            <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 bg-rushb-black/90 backdrop-blur-lg border-t border-white/10 z-50">
                <button className="w-full bg-rushb-gold text-black font-bold py-3.5 rounded-xl shadow-[0_0_20px_-5px_rgba(234,179,8,0.5)] active:scale-95 transition-transform flex justify-between px-6">
                    <span>立即购买</span>
                    <span>¥{skin.price}</span>
                </button>
            </div>
        </div>
    );
}
