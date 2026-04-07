'use client';

import { useState } from 'react';
import styles from './OrderPanel.module.css';

const initialItems = [
  {
    id: 1,
    name: 'Burger Mozza XL',
    description: 'Extra cheese',
    price: 39,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop',
  },
  {
    id: 2,
    name: 'Burger Mozza XL',
    description: 'Extra cheese',
    price: 39,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1550317138-10000687a72b?w=200&h=200&fit=crop',
  },
];

export default function OrderPanel() {
  const [orderItems, setOrderItems] = useState(initialItems);
  const deliveryFee = 9;

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity < 1) {
      setOrderItems((prev) => prev.filter((item) => item.id !== id));
    } else {
      setOrderItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity } : item))
      );
    }
  };

  const removeItem = (id: number) => {
    setOrderItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subTotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subTotal + deliveryFee;

  return (
    <div className={styles.orderPanel}>
      <div className={styles.header}>
        <h2 className={styles.title}>My Order</h2>
        <p className={styles.deliveryLabel}>Delivery address</p>
        <div className={styles.addressRow}>
          <span className={styles.addressText}>1342 Morris Street</span>
          <button className={styles.chevronBtn}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2.5">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        </div>
        <div className={styles.metaRow}>
          <span className={styles.metaItem}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            40mins
          </span>
          <span className={styles.metaItem}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            5km
          </span>
        </div>
      </div>

      <div className={styles.orderItems}>
        {orderItems.map((item) => (
          <div key={item.id} className={styles.orderItem}>
            <div
              className={styles.itemImage}
              style={{ backgroundImage: `url(${item.image})` }}
            />
            <div className={styles.itemDetails}>
              <div className={styles.itemTopRow}>
                <div>
                  <p className={styles.itemName}>{item.name}</p>
                  <p className={styles.itemDesc}>{item.description}</p>
                </div>
                <span className={styles.itemPrice}>&amp;{item.price}</span>
              </div>
              <div className={styles.itemControls}>
                <button
                  className={styles.removeBtn}
                  onClick={() => removeItem(item.id)}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2.5">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
                <div className={styles.quantityControl}>
                  <span className={styles.quantityNum}>{item.quantity}</span>
                  <div className={styles.quantityArrows}>
                    <button
                      className={styles.arrowBtn}
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="3">
                        <polyline points="18 15 12 9 6 15" />
                      </svg>
                    </button>
                    <button
                      className={styles.arrowBtn}
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="3">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.summary}>
        <div className={styles.summaryRow}>
          <span className={styles.summaryLabel}>Sub Total</span>
          <span className={styles.summaryValue}>&amp;{subTotal}</span>
        </div>
        <div className={styles.summaryRow}>
          <span className={styles.summaryLabel}>Delivery Fee</span>
          <span className={styles.summaryValue}>&amp;{deliveryFee}</span>
        </div>
      </div>

      <div className={styles.totalRow}>
        <span className={styles.totalLabel}>Total</span>
        <span className={styles.totalValue}>&amp;{total}</span>
      </div>

      <button className={styles.checkoutBtn}>Check Out</button>
    </div>
  );
}
