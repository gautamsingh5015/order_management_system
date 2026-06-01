import React from 'react';
import { formatINR } from '../utils/currency';

export default function Dashboard({ stats, onNavigate }) {
  const { 
    total_products = 0, 
    total_customers = 0, 
    total_orders = 0, 
    total_revenue = 0, 
    low_stock_products = [] 
  } = stats || {};

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Executive Summary</h1>
          <p className="page-subtitle">Overview of products, customers, transactions, and inventory health.</p>
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-card" style={{ borderLeft: '4px solid #007bff' }}>
          <div className="metric-header">Total Products</div>
          <div className="metric-value">{total_products}</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #28a745' }}>
          <div className="metric-header">Total Customers</div>
          <div className="metric-value">{total_customers}</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #17a2b8' }}>
          <div className="metric-header">Active Orders</div>
          <div className="metric-value">{total_orders}</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #ffc107' }}>
          <div className="metric-header">Accumulated Revenue</div>
          <div className="metric-value">
            {formatINR(total_revenue)}
          </div>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="card">
          <h3 style={{ marginTop: 0, marginBottom: '10px' }}>Quick Actions</h3>
          <p style={{ color: '#6c757d', marginBottom: '15px', fontSize: '14px' }}>
            Use these shortcuts to quickly perform tasks in the system.
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => onNavigate('orders', { openCreateModal: true })}>
              Draft New Order
            </button>
            <button className="btn btn-secondary" onClick={() => onNavigate('products', { openCreateModal: true })}>
              Add Product
            </button>
            <button className="btn btn-secondary" onClick={() => onNavigate('customers', { openCreateModal: true })}>
              Register Customer
            </button>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginTop: 0, marginBottom: '5px', color: '#dc3545' }}>Low Stock Alerts</h3>
          <p style={{ color: '#6c757d', fontSize: '13px', marginBottom: '15px' }}>
            Products with less than 10 items remaining in stock.
          </p>

          <div className="alerts-list">
            {low_stock_products.length === 0 ? (
              <div style={{ padding: '15px', textAlign: 'center', color: '#28a745', fontWeight: 'bold' }}>
                All inventory stock levels are healthy!
              </div>
            ) : (
              low_stock_products.map((product) => (
                <div key={product.id} className="alert-item">
                  <div>
                    <strong>{product.name}</strong>
                    <div style={{ fontSize: '12px', color: '#6c757d' }}>SKU: {product.sku}</div>
                  </div>
                  <span className="alert-badge">{product.quantity} left</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
