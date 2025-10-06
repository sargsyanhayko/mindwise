import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from '../hooks/useNavigate';
import { LogOut, Package, Users } from 'lucide-react';
import { ProductsManager } from '../components/admin/ProductsManager';
import { TeamManager } from '../components/admin/TeamManager';

type Tab = 'products' | 'team';

export const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState<Tab>('products');
  const { signOut, user } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/adminpanel');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">{user?.email}</span>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors"
              >
                <LogOut size={20} />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="border-b border-gray-200">
            <div className="flex">
              <button
                onClick={() => setActiveTab('products')}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                  activeTab === 'products'
                    ? 'border-b-2 border-slate-800 text-slate-800'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Package size={20} />
                Products
              </button>
              <button
                onClick={() => setActiveTab('team')}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                  activeTab === 'team'
                    ? 'border-b-2 border-slate-800 text-slate-800'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Users size={20} />
                Team Members
              </button>
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'products' && <ProductsManager />}
            {activeTab === 'team' && <TeamManager />}
          </div>
        </div>
      </div>
    </div>
  );
};
