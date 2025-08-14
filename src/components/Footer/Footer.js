import React from 'react';
import { FaPhone, FaWhatsapp, FaTelegram, FaVk } from 'react-icons/fa';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>Киты</h3>
            <p className={styles.footerDescription}>
              Профессиональные демонтажные работы в квартире, офисе или частном доме. 
              Быстро, качественно и на совесть.
            </p>
          </div>
          
          <div className={styles.footerSection}>
            <h4 className={styles.footerSubtitle}>Контакты</h4>
            <div className={styles.contactInfo}>
              <a href="tel:+7XXXXXXXXX" className={styles.contactPhone}>
                <FaPhone /> +7 (XXX) XXX-XX-XX
              </a>
              <a href="https://wa.me/7XXXXXXXXX" className={styles.contactWhatsapp}>
                <FaWhatsapp /> WhatsApp
              </a>
              <a href="https://t.me/username" className={styles.contactTelegram}>
                <FaTelegram /> Telegram
              </a>
            </div>
          </div>
          
          <div className={styles.footerSection}>
            <h4 className={styles.footerSubtitle}>Социальные сети</h4>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialLink} aria-label="ВКонтакте">
                <FaVk />
              </a>
              <a href="#" className={styles.socialLink} aria-label="Telegram">
                <FaTelegram />
              </a>
              <a href="#" className={styles.socialLink} aria-label="WhatsApp">
                <FaWhatsapp />
              </a>
            </div>
          </div>
        </div>
        
        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            © {currentYear} "Киты". Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 