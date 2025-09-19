'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import LogoIcon from '../../components/LogoIcon';
import LogoText from '../../components/LogoText';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  status: 'active' | 'inactive';
  image: string;
  features: string[];
  specifications: Record<string, string>;
}

export default function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('products');
  // const [showAddModal, setShowAddModal] = useState(false);
  // const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const router = useRouter();

  // Check authentication
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('adminAuth');
    if (!isAuthenticated) {
      router.push('/admin/login');
    }
  }, [router]);

  // Load sample products
  useEffect(() => {
    setTimeout(() => {
      setProducts([
        {
          id: '1',
          name: 'Robotic Floor Cleaner Pro',
          description: 'Advanced autonomous floor cleaning robot with AI navigation',
          price: 25000,
          category: 'Floor Care',
          status: 'active',
          image: '/product-1.jpg',
          features: ['AI Navigation', 'Self-Charging', 'Real-time Monitoring'],
          specifications: {
            'Battery Life': '8 hours',
            'Coverage Area': '5000 sq ft',
            'Noise Level': '< 60 dB',
            'Weight': '45 kg'
          }
        },
        {
          id: '2',
          name: 'Inventory Scanner X1',
          description: 'Real-time inventory tracking and management system',
          price: 15000,
          category: 'Inventory',
          status: 'active',
          image: '/product-2.jpg',
          features: ['Real-time Tracking', 'Barcode Scanning', 'Analytics Dashboard'],
          specifications: {
            'Scan Range': '10 meters',
            'Battery Life': '12 hours',
            'Connectivity': 'WiFi, Bluetooth',
            'Weight': '2.5 kg'
          }
        }
      ]);
      setIsLoading(false);
    }, 1000);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    router.push('/admin/login');
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const handleToggleStatus = (id: string) => {
    setProducts(products.map(p => 
      p.id === id ? { ...p, status: p.status === 'active' ? 'inactive' : 'active' } : p
    ));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-neutral-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="bg-neutral-900 shadow-lg border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <LogoIcon size="md" />
              <LogoText size="md" />
              <span className="text-sm text-neutral-400 ml-4">Admin Dashboard</span>
            </div>
            <button
              onClick={handleLogout}
              className="btn-secondary text-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('products')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'products'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-neutral-400 hover:text-neutral-300'
              }`}
            >
              Products
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'analytics'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-neutral-400 hover:text-neutral-300'
              }`}
            >
              Analytics
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'settings'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-neutral-400 hover:text-neutral-300'
              }`}
            >
              Settings
            </button>
          </nav>
        </div>

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold text-white">Product Management</h1>
              <button
                onClick={() => {/* setShowAddModal(true) */}}
                className="btn-primary"
              >
                Add Product
              </button>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <div key={product.id} className="card">
                  <div className="aspect-w-16 aspect-h-9 bg-neutral-800 rounded-lg mb-4">
                    <div className="flex items-center justify-center text-neutral-500">
                      Product Image
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-white">{product.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      product.status === 'active' 
                        ? 'status-active' 
                        : 'status-inactive'
                    }`}>
                      {product.status}
                    </span>
                  </div>
                  
                  <p className="text-neutral-400 text-sm mb-3">{product.description}</p>
                  
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-bold text-primary">${product.price.toLocaleString()}</span>
                    <span className="text-sm text-neutral-500">{product.category}</span>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => {/* setEditingProduct(product) */}}
                      className="flex-1 btn-secondary text-sm py-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleToggleStatus(product.id)}
                      className={`flex-1 text-sm py-2 rounded-lg font-medium transition-fast ${
                        product.status === 'active'
                          ? 'bg-red-900/30 text-red-300 hover:bg-red-900/50 border border-red-500/30'
                          : 'bg-green-900/30 text-green-300 hover:bg-green-900/50 border border-green-500/30'
                      }`}
                    >
                      {product.status === 'active' ? 'Deactivate' : 'Activate'}
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(product.id)}
                      className="px-3 py-2 text-red-400 hover:bg-red-900/20 rounded-lg transition-fast"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div>
            <h1 className="text-2xl font-bold text-white mb-6">Analytics Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card text-center">
                <h3 className="text-3xl font-bold text-primary mb-2">12</h3>
                <p className="text-neutral-400">Total Products</p>
              </div>
              <div className="card text-center">
                <h3 className="text-3xl font-bold text-primary mb-2">8</h3>
                <p className="text-neutral-400">Active Products</p>
              </div>
              <div className="card text-center">
                <h3 className="text-3xl font-bold text-primary mb-2">$450K</h3>
                <p className="text-neutral-400">Total Value</p>
              </div>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div>
            <h1 className="text-2xl font-bold text-white mb-6">Settings</h1>
            <div className="card">
              <h3 className="text-lg font-semibold mb-4 text-white">Product Management Template</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2 text-white">Required Product Fields:</h4>
                  <ul className="list-disc list-inside text-sm text-neutral-400 space-y-1">
                    <li>Product Name (string, required)</li>
                    <li>Description (text, required)</li>
                    <li>Price (number, required)</li>
                    <li>Category (select: Floor Care, Inventory, AI Systems)</li>
                    <li>Status (active/inactive)</li>
                    <li>Product Image (file upload)</li>
                    <li>Features (array of strings)</li>
                    <li>Specifications (key-value pairs)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2 text-white">Content Management:</h4>
                  <ul className="list-disc list-inside text-sm text-neutral-400 space-y-1">
                    <li>Homepage hero content</li>
                    <li>Feature descriptions</li>
                    <li>Industry-specific content</li>
                    <li>Testimonials and case studies</li>
                    <li>Blog posts and news</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2 text-white">SEO Management:</h4>
                  <ul className="list-disc list-inside text-sm text-neutral-400 space-y-1">
                    <li>Meta titles and descriptions</li>
                    <li>Page keywords</li>
                    <li>Open Graph images</li>
                    <li>Structured data markup</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}