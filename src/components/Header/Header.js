import React, { useState } from 'react';
import styles from './Header.module.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.headerContent}>
          <div className={styles.logo}>
            <h2>Киты</h2>
          </div>
          
          <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}>
            <ul className={styles.navList}>
              <li><button onClick={() => scrollToSection('services')}>Услуги</button></li>
              <li><button onClick={() => scrollToSection('advantages')}>Преимущества</button></li>
              <li><button onClick={() => scrollToSection('cta')}>Контакты</button></li>
            </ul>
          </nav>

          <div className={styles.contacts}>
            <a href="tel:+7XXXXXXXXX" className={styles.phone}>
              +7 (XXX) XXX-XX-XX
            </a>
            <button className={`btn ${styles.callbackBtn}`}>
              Заказать звонок
            </button>
          </div>

          <button 
            className={styles.mobileMenuBtn}
            onClick={toggleMenu}
            aria-label="Открыть меню"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header; 