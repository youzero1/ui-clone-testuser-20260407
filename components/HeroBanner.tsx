import styles from './HeroBanner.module.css';

export default function HeroBanner() {
  return (
    <div className={styles.bannerContainer}>
      <div className={styles.banner}>
        <div className={styles.bannerContent}>
          <div className={styles.offerBadge}></div>
          <h2 className={styles.offerText}>30% Off</h2>
          <p className={styles.offerSubtext}>Fitness Meal</p>
        </div>
        <div className={styles.bannerImageSection}>
          <div
            className={styles.bannerImage}
            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&h=300&fit=crop&grayscale)' }}
          />
        </div>
        <div className={styles.orangeSlant} />
      </div>
      <div className={styles.dots}>
        <span className={`${styles.dot} ${styles.activeDot}`} />
        <span className={styles.dot} />
        <span className={styles.dot} />
      </div>
    </div>
  );
}
