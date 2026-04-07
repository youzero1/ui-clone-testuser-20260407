'use client';

import { useState } from 'react';
import styles from './FoodGrid.module.css';

const foodItems = [
  {
    id: 1,
    name: 'Panera Soup',
    category: 'Fast-Food',
    price: '&39',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&h=200&fit=crop',
    liked: false,
  },
  {
    id: 2,
    name: "Noodle's",
    category: 'Fast-Food',
    price: '&39',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&h=200&fit=crop',
    liked: false,
  },
  {
    id: 3,
    name: 'Panera Soup',
    category: 'Fast-Food',
    price: '&39',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300&h=200&fit=crop',
    liked: false,
  },
  {
    id: 4,
    name: 'Grilled Fish',
    category: 'Fast-Food',
    price: '&39',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=300&h=200&fit=crop',
    liked: true,
  },
  {
    id: 5,
    name: 'Roasted Chicken',
    category: 'Fast-Food',
    price: '&39',
    image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c8?w=300&h=200&fit=crop',
    liked: true,
  },
  {
    id: 6,
    name: 'Seafood Bowl',
    category: 'Fast-Food',
    price: '&39',
    image: 'https://images.unsplash.com/photo-1534482421-64566f976cfa?w=300&h=200&fit=crop',
    liked: false,
  },
];

export default function FoodGrid() {
  const [likedItems, setLikedItems] = useState<Record<number, boolean>>(
    Object.fromEntries(foodItems.map((item) => [item.id, item.liked]))
  );

  const toggleLike = (id: number) => {
    setLikedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className={styles.grid}>
      {foodItems.map((item) => (
        <div key={item.id} className={styles.card}>
          <div className={styles.imageWrapper}>
            <div
              className={styles.image}
              style={{ backgroundImage: `url(${item.image})` }}
            />
            <button
              className={`${styles.likeBtn} ${likedItems[item.id] ? styles.liked : ''}`}
              onClick={() => toggleLike(item.id)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill={likedItems[item.id] ? '#e8552a' : '#ccc'}>
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </div>
          <div className={styles.cardInfo}>
            <div className={styles.cardLeft}>
              <p className={styles.foodName}>{item.name}</p>
              <p className={styles.foodCategory}>{item.category}</p>
            </div>
            <p className={styles.foodPrice}>{item.price}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
