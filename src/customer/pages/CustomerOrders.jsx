import React, { useState } from 'react';
import { 

  MdNotifications, 
  MdVerified, 
  MdExplore, 
  MdSearch, 
  MdShoppingBasket,
 
} from 'react-icons/md';
import ThemeToggle from '../../components/ThemeToggle';

const CustomerOrders = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('active');

  const orders = [
    {
      id: 'TC-8821',
      shopName: 'The Royal Stitch',
      status: 'Measuring',
      garment: 'Bespoke Italian Suit',
      price: 850.00,
      date: 'Oct 12, 2023',
      progress: 25,
      statusColor: 'text-blue-700 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400',
      barColor: 'bg-blue-500',
      img: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=100&h=100&fit=crop'
    },
    {
      id: 'TC-9012',
      shopName: 'Artisan Drapers',
      status: 'Stitching',
      garment: 'Casual Linen Shirt',
      price: 120.00,
      date: 'Oct 08, 2023',
      progress: 60,
      statusColor: 'text-orange-700 bg-orange-100 dark:bg-orange-900/30 dark:text-orange-400',
      barColor: 'bg-orange-500',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    },
    {
      id: 'TC-7742',
      shopName: 'Graceful Threads',
      status: 'Ready',
      garment: 'Evening Gown',
      price: 450.00,
      date: 'Sep 28, 2023',
      progress: 100,
      statusColor: 'text-emerald-700 bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400',
      barColor: 'bg-emerald-500',
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
    }
  ];

  return (
    <div>
      <div className="bg-slate-50 dark:bg-[#0f172a] text-slate-900 dark:text-slate-100 min-h-screen flex font-sans transition-colors duration-300">
        
       

        {/* Main Content */}
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <header className="h-16 flex items-center justify-between px-8 bg-white dark:bg-[#0f172a] border-b border-slate-200 dark:border-slate-800">
            <h2 className="text-xl font-bold">My Orders</h2>
            <div className="flex items-center gap-4">
              <ThemeToggle/>
              <button className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                <MdNotifications className="text-2xl" />
              </button>
              <div className="h-8 w-8 rounded-full bg-[#10b981] flex items-center justify-center text-white font-bold text-xs">
                JD
              </div>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto p-8 space-y-8">
            {/* Tabs */}
            <div className="flex border-b border-slate-200 dark:border-slate-800">
              <button 
                onClick={() => setActiveTab('active')}
                className={`px-6 py-3 border-b-2 text-sm font-semibold transition-all ${activeTab === 'active' ? 'border-[#10b981] text-[#10b981]' : 'border-transparent text-slate-500'}`}
              >
                Active Orders (3)
              </button>
              <button 
                onClick={() => setActiveTab('past')}
                className={`px-6 py-3 border-b-2 text-sm font-medium transition-all ${activeTab === 'past' ? 'border-[#10b981] text-[#10b981]' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
              >
                Past Orders
              </button>
            </div>

            {/* Orders Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {orders.map((order) => (
                <div key={order.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <img alt={order.shopName} className="w-12 h-12 rounded-full object-cover border-2 border-slate-100 dark:border-slate-800" src={order.img}/>
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-white">{order.shopName}</h3>
                        <p className="text-xs text-slate-500">Order #{order.id}</p>
                      </div>
                    </div>
                    <span className={`${order.statusColor} text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider`}>
                      {order.status}
                    </span>
                  </div>
                  
                  <div className="p-5 space-y-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-xs text-slate-500 uppercase font-bold tracking-tight">Garment</p>
                        <p className="font-medium">{order.garment}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-500 uppercase font-bold tracking-tight">Price</p>
                        <p className="font-bold text-[#10b981]">${order.price.toFixed(2)}</p>
                      </div>
                    </div>
                    
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div 
                        className={`${order.barColor} h-full transition-all duration-1000`} 
                        style={{ width: `${order.progress}%` }}
                      ></div>
                    </div>
                    
                    <div className="flex justify-between items-center pt-2">
                      <p className="text-xs text-slate-400">Ordered on {order.date}</p>
                      <button className="text-xs font-bold text-[#10b981] hover:underline">
                        {order.status === 'Ready' ? 'Collect Now' : 'View Details'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State (Toggle hidden class to see) */}
            <div className="hidden py-16 flex flex-col items-center text-center">
              <div className="mb-6 relative">
                <div className="w-48 h-48 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full flex items-center justify-center">
                  <MdShoppingBasket className="text-[#10b981] text-7xl opacity-50" />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-white dark:bg-slate-900 p-2 rounded-full shadow-lg">
                  <MdSearch className="text-[#10b981] text-2xl" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2">You have no active orders yet</h3>
              <p className="text-slate-500 dark:text-slate-400 max-w-sm mb-8">Ready to get your perfect fit? Browse our network of master tailors and start your first custom order.</p>
              <button className="bg-[#10b981] hover:bg-emerald-600 text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2 active:scale-95">
                <MdExplore className="text-xl" /> Find a Tailor
              </button>
            </div>

            {/* Guarantee Section */}
            <div className="bg-emerald-500/5 dark:bg-emerald-500/10 border border-[#10b981]/10 p-6 rounded-2xl flex items-center gap-4">
              <div className="p-3 bg-[#10b981] rounded-xl text-white shadow-lg shadow-emerald-500/20">
                <MdVerified className="text-2xl" />
              </div>
              <div>
                <h4 className="font-bold">TailorConnect Guarantee</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">Every order is protected by our Perfect Fit guarantee. Not happy? We'll cover your alterations.</p>
              </div>
            </div>
          </div>
        </main>

      </div>
    </div>
  );
};

// Reusable Nav Component
const SidebarLink = ({ icon, label, active = false }) => (
  <a 
    href="#"
    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all group ${
      active 
      ? 'bg-[#10b981]/10 text-[#10b981] border-r-4 border-[#10b981]' 
      : 'hover:bg-slate-800 hover:text-white text-slate-400'
    }`}
  >
    <span className="text-xl">{icon}</span>
    <span className="font-medium">{label}</span>
  </a>
);

export default CustomerOrders;