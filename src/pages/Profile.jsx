import React from 'react';
import Layout from '../components/Layout';
import { Settings, ShieldCheck, Wallet, CreditCard, ChevronRight, Package, History, Heart } from 'lucide-react';

export default function Profile({ onNavigate }) {
    return (
        <Layout activeTab="profile" onNavigate={onNavigate}>
            {/* Header / User Info */}
            <div className="px-6 pt-8 pb-6 bg-gradient-to-b from-gray-800/50 to-transparent">
                <div className="flex items-center gap-4 mb-6">
                    <div className="relative">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-rushb-gold to-yellow-600 p-0.5">
                            <img src="https://avatars.githubusercontent.com/u/10137?v=4" alt="Avatar" className="w-full h-full rounded-full border-2 border-black" />
                        </div>
                        <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-black"></div>
                    </div>
                    <div className="flex-1">
                        <h1 className="text-xl font-bold flex items-center gap-2">
                            RushB_Player
                            <span className="bg-rushb-gold/20 text-rushb-gold text-[10px] px-2 py-0.5 rounded border border-rushb-gold/30">LV.100</span>
                        </h1>
                        <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                            <img src="https://store.cloudflare.steamstatic.com/public/shared/images/header/globalheader_logo.png?t=962016" className="h-3 opacity-50" />
                            <span>Steam ID: 76561198...</span>
                        </div>
                    </div>
                    <button className="text-gray-400 hover:text-white">
                        <Settings className="w-6 h-6" />
                    </button>
                </div>

                {/* Wallet Card */}
                <div className="bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-2xl p-5 shadow-lg relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Wallet className="w-24 h-24 -rotate-12" />
                    </div>

                    <div className="relative z-10">
                        <div className="text-xs text-gray-400 mb-1">总资产 (RMB)</div>
                        <div className="text-3xl font-bold font-mono text-white mb-4">¥ 8,942.00</div>

                        <div className="flex gap-3">
                            <button className="flex-1 bg-rushb-gold text-black text-sm font-bold py-2 rounded-lg active:scale-95 transition-transform">
                                充值
                            </button>
                            <button className="flex-1 bg-white/10 text-white text-sm font-bold py-2 rounded-lg border border-white/5 active:bg-white/20 transition-colors">
                                提现
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4 px-6 mb-6">
                <div className="bg-white/5 rounded-xl p-3 text-center border border-white/5">
                    <div className="text-rushb-gold font-bold text-lg">100%</div>
                    <div className="text-[10px] text-gray-500 mt-1">发货率</div>
                </div>
                <div className="bg-white/5 rounded-xl p-3 text-center border border-white/5">
                    <div className="text-blue-400 font-bold text-lg font-mono">2m</div>
                    <div className="text-[10px] text-gray-500 mt-1">平均发货</div>
                </div>
                <div className="bg-white/5 rounded-xl p-3 text-center border border-white/5">
                    <div className="text-green-400 font-bold text-lg">986</div>
                    <div className="text-[10px] text-gray-500 mt-1">信用分</div>
                </div>
            </div>

            {/* VIP Banner */}
            <div className="px-6 mb-6">
                <div className="bg-gradient-to-r from-yellow-700/40 to-yellow-900/40 border border-yellow-600/30 rounded-xl p-4 flex items-center justify-between relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://design-system.service.gov.uk/img/patterns/background-pattern.png')] opacity-10"></div>
                    <div className="relative z-10">
                        <div className="text-rushb-gold font-bold italic text-lg">RushB PLUS+</div>
                        <div className="text-[10px] text-yellow-200/70">尊享 0 手续费特权</div>
                    </div>
                    <button className="relative z-10 bg-rushb-gold text-black text-xs font-bold px-3 py-1.5 rounded-lg active:scale-95 transition-transform">
                        立即开通
                    </button>
                </div>
            </div>

            {/* Services Grid */}
            <div className="px-6 mb-6">
                <h3 className="text-sm font-bold text-gray-400 mb-3 ml-1">我的服务</h3>
                <div className="grid grid-cols-4 gap-3">
                    <ServiceItem icon={CreditCard} label="卡券包" />
                    <ServiceItem icon={Heart} label="心愿单" badge="5" />
                    <ServiceItem icon={History} label="浏览历史" />
                    <ServiceItem icon={ShieldCheck} label="安全中心" />
                </div>
            </div>

            {/* Recent Transactions */}
            <div className="px-6 mb-6">
                <TransactionHistory />
            </div>

            {/* Menu List */}
            <div className="px-6 space-y-3 pb-24">
                <MenuItem icon={Package} label="我的库存" value="128件" onClick={() => onNavigate('sell')} />
                <MenuItem icon={Wallet} label="账单明细" onClick={() => { }} />
                <MenuItem icon={Settings} label="偏好设置" onClick={() => { }} />
            </div>
        </Layout>
    );
}

const TransactionHistory = () => {
    const [activeTab, setActiveTab] = React.useState('buy');

    // Mock Data
    const transactions = {
        buy: [
            { id: 1, name: 'AK-47 | Asiimov', price: '899', date: '2023-10-24', status: 'Completed', image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV092lnYmGmOHLPr7Vn35c18lwmO7Eu4ih2Q22qRE9Mm2iJNeQJgM7NVrWrFPrw-bvg5W9vszNzHNg7CIq4S7ZyxGygx0dM8I5F_2X/360fx360f' },
            { id: 2, name: 'USP-S | Kill Confirmed', price: '340', date: '2023-10-22', status: 'Completed', image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpoo6m1FBRp3_bGcjhQ09-jq5WYh8j_OrfdqWhe5sN4mOTE8bP4jVC9vh5yZm-icI6XJ1VqZlrX_Fm8x-q915C6v5qbynI36yEm5XnD30vgnYc3grs/360fx360f' },
        ],
        sell: [
            { id: 3, name: 'AWP | Fade', price: '8,500', date: '2023-10-20', status: 'Processing', image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAZt7PLfYQJS7c27h7-HnvD8J_WElT8Gu513j-rN8YXz3Fbt_0c4Ym_xIdTGcVU9MguEqVm9wO_ngpC8v5_Kzndj7CQn4XyLzkS00wYMMLLs8t5WjA/360fx360f' },
        ]
    };

    return (
        <div className="bg-white/5 rounded-2xl border border-white/5 overflow-hidden">
            <div className="flex border-b border-white/5">
                <button
                    onClick={() => setActiveTab('buy')}
                    className={`flex-1 py-3 text-sm font-bold transition-colors ${activeTab === 'buy' ? 'bg-white/5 text-rushb-gold' : 'text-gray-500 hover:text-white'}`}
                >
                    我买到的
                </button>
                <div className="w-px bg-white/5"></div>
                <button
                    onClick={() => setActiveTab('sell')}
                    className={`flex-1 py-3 text-sm font-bold transition-colors ${activeTab === 'sell' ? 'bg-white/5 text-rushb-gold' : 'text-gray-500 hover:text-white'}`}
                >
                    我卖出的
                </button>
            </div>
            <div className="p-2">
                {transactions[activeTab].map(tx => (
                    <div key={tx.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors">
                        <img src={tx.image} className="w-12 h-12 object-contain bg-black/20 rounded-lg p-1" />
                        <div className="flex-1 min-w-0">
                            <div className="text-xs font-bold truncate text-gray-200">{tx.name}</div>
                            <div className="text-[10px] text-gray-500">{tx.date}</div>
                        </div>
                        <div className="text-right">
                            <div className={`font-mono font-bold text-sm ${activeTab === 'buy' ? 'text-white' : 'text-green-400'}`}>
                                {activeTab === 'buy' ? '-' : '+'}¥{tx.price}
                            </div>
                            <div className={`text-[10px] ${tx.status === 'Completed' ? 'text-gray-500' : 'text-rushb-gold'}`}>
                                {tx.status === 'Completed' ? '交易完成' : '进行中'}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <button className="w-full py-2 text-xs text-center text-gray-500 hover:text-white border-t border-white/5">
                查看全部记录
            </button>
        </div>
    );
};

const ServiceItem = ({ icon: Icon, label, badge }) => (
    <button className="flex flex-col items-center gap-2 bg-white/5 p-3 rounded-xl border border-white/5 active:bg-white/10 transition-colors relative">
        <div className="p-2 bg-black/40 rounded-full text-rushb-gold">
            <Icon className="w-5 h-5" />
        </div>
        <span className="text-[10px] text-gray-300">{label}</span>
        {badge && (
            <div className="absolute top-2 right-2 bg-red-500 text-white text-[8px] font-bold px-1 rounded-full">{badge}</div>
        )}
    </button>
)

const MenuItem = ({ icon: Icon, label, value, valueColor = "text-gray-500", onClick }) => (
    <button
        onClick={onClick}
        className="w-full flex items-center justify-between bg-white/5 p-4 rounded-xl border border-white/5 active:bg-white/10 transition-colors"
    >
        <div className="flex items-center gap-3">
            <div className="p-2 bg-black/40 rounded-lg text-gray-300">
                <Icon className="w-5 h-5" />
            </div>
            <span className="text-sm font-bold text-gray-200">{label}</span>
        </div>
        <div className="flex items-center gap-2">
            {value && <span className={`text-xs ${valueColor}`}>{value}</span>}
            <ChevronRight className="w-4 h-4 text-gray-600" />
        </div>
    </button>
)
