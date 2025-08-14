import React from 'react';
import styles from './Hero.module.css';

const Hero = () => {
  const scrollToCTA = () => {
    const element = document.getElementById('cta');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>
              Любые демонтажные работы. Быстро и на совесть.
            </h1>
            <p className={styles.heroSubtitle}>
              В квартире, офисе или частном доме. Не тратьте свои силы и время — доверьте грязную работу нам!
            </p>
            <button 
              className={`btn ${styles.heroBtn}`}
              onClick={scrollToCTA}
            >
              Оценить стоимость по фото/видео
            </button>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.heroImage}>
              <div className={styles.imagePlaceholder}>
                <span>🏗️</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.heroBackground}></div>
    </section>
  );
};

export default Hero; 