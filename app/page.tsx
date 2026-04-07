'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import SearchBar from '@/components/SearchBar';
import HeroBanner from '@/components/HeroBanner';
import CategoryTabs from '@/components/CategoryTabs';
import FoodGrid from '@/components/FoodGrid';
import OrderPanel from '@/components/OrderPanel';
import styles from './page.module.css';

export default function Home() {
  const [activeTab, setActiveTab] = useState('Nearby');

  return (
    <div className={styles.pageWrapper}>
      {/* Corner decorative food images */}
      <div className={styles.cornerTopLeft}>
        <div className={styles.cornerCircle} style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&h=200&fit=crop)' }} />
      </div>
      <div className={styles.cornerTopRight}>
        <div className={styles.cornerCircle} style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=200&h=200&fit=crop)' }} />
      </div>
      <div className={styles.cornerBottomLeft}>
        <div className={styles.cornerCircle} style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200&fit=crop)' }} />
      </div>
      <div className={styles.cornerBottomRight}>
        <div className={styles.cornerCircle} style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=200&h=200&fit=crop)' }} />
      </div>

      <div className={styles.appContainer}>
        {/* Left Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className={styles.mainContent}>
          <SearchBar />
          <HeroBanner />
          <CategoryTabs activeTab={activeTab} onTabChange={setActiveTab} />
          <FoodGrid />
        </div>

        {/* Right Order Panel */}
        <OrderPanel />
      </div>
    </div>
  );
}
