import styles from './CategoryTabs.module.css';

const tabs = [
  { name: 'Nearby', icon: '📍' },
  { name: 'Promotion', icon: '🍕' },
  { name: 'Newcomers', icon: '🍕' },
  { name: 'Best Seller', icon: '🏷️' },
  { name: 'Top Rated', icon: '⭐' },
  { name: 'All', icon: '⊞' },
];

interface CategoryTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function CategoryTabs({ activeTab, onTabChange }: CategoryTabsProps) {
  return (
    <div className={styles.tabsContainer}>
      {tabs.map((tab) => (
        <button
          key={tab.name}
          className={`${styles.tab} ${activeTab === tab.name ? styles.activeTab : ''}`}
          onClick={() => onTabChange(tab.name)}
        >
          <span className={styles.tabIcon}>{tab.icon}</span>
          <span className={styles.tabName}>{tab.name}</span>
        </button>
      ))}
    </div>
  );
}
