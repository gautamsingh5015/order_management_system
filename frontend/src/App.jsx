import React, { useState, useEffect } from 'react';
import { api } from './api';
import Dashboard from './components/Dashboard';
import Products from './components/Products';
import Customers from './components/Customers';
import Orders from './components/Orders';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [tabProps, setTabProps] = useState({});

  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refreshAllData = async () => {
    setLoading(true);
    setError('');
    try {
      const [statsData, productsData, customersData, ordersData] = await Promise.all([
        api.getStats(),
        api.getProducts(),
        api.getCustomers(),
        api.getOrders()
      ]);
      setStats(statsData);
      setProducts(productsData);
      setCustomers(customersData);
      setOrders(ordersData);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to connect to the backend server. Make sure the API service is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshAllData();
  }, []);

  const handleNavigate = (tab, props = {}) => {
    setTabProps(props);
    setActiveTab(tab);
  };

  const renderTabContent = () => {
    if (loading && !stats) {
      return (
        <div className="empty-state" style={{ padding: '80px 20px' }}>
          <h2>Syncing Data...</h2>
          <p style={{ color: '#6c757d' }}>Connecting to database tables and loading transaction ledger...</p>
        </div>
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard stats={stats} onNavigate={handleNavigate} />;
      case 'products':
        return (
          <Products 
            products={products} 
            onRefresh={refreshAllData} 
            initialOpenCreate={!!tabProps.openCreateModal}
          />
        );
      case 'customers':
        return (
          <Customers 
            customers={customers} 
            onRefresh={refreshAllData} 
            initialOpenCreate={!!tabProps.openCreateModal}
          />
        );
      case 'orders':
        return (
          <Orders 
            orders={orders} 
            products={products}
            customers={customers}
            onRefresh={refreshAllData} 
            initialOpenCreate={!!tabProps.openCreateModal}
          />
        );
      default:
        return <Dashboard stats={stats} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="brand-section">
          <span className="brand-name">Management Hub</span>
        </div>
        <nav className="navigation-tabs">
          <button 
            className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => handleNavigate('dashboard')}
          >
            Dashboard
          </button>
          <button 
            className={`nav-tab ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => handleNavigate('products')}
          >
            Products
          </button>
          <button 
            className={`nav-tab ${activeTab === 'customers' ? 'active' : ''}`}
            onClick={() => handleNavigate('customers')}
          >
            Customers
          </button>
          <button 
            className={`nav-tab ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => handleNavigate('orders')}
          >
            Orders
          </button>
        </nav>
        <div>
          <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '13px' }} onClick={refreshAllData} disabled={loading}>
            {loading ? 'Refreshing...' : 'Refresh Data'}
          </button>
        </div>
      </header>

      <main className="main-content">
        {error && (
          <div className="alert alert-error" style={{ marginBottom: '20px' }}>
            <strong>Connection Error:</strong> {error}
          </div>
        )}
        
        {renderTabContent()}
      </main>
    </div>
  );
}
