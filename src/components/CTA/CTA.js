import React from 'react';
import { FaPhone, FaWhatsapp } from 'react-icons/fa';
import styles from './CTA.module.css';

const CTA = () => {
  return (
    <section id="cta" className={`section ${styles.cta}`}>
      <div className="container">
        <div className={styles.ctaContent}>
          <div className={styles.ctaText}>
            <h2 className={styles.ctaTitle}>Готовы начать?</h2>
            <p className={styles.ctaDescription}>
              Позвоните нам прямо сейчас, и мы назовем точную цену за 5 минут!
            </p>
            <div className={styles.ctaPhone}>
              <FaPhone className={styles.phoneIcon} />
              <a href="tel:+7XXXXXXXXX" className={styles.phoneNumber}>
                +7 (XXX) XXX-XX-XX
              </a>
            </div>
            <div className={styles.ctaButtons}>
              <a href="tel:+7XXXXXXXXX" className={`btn ${styles.ctaBtn}`}>
                <FaPhone /> Позвонить сейчас
              </a>
              <a href="https://wa.me/7XXXXXXXXX" className={`btn btn-outline ${styles.whatsappBtn}`}>
                <FaWhatsapp /> Написать в WhatsApp
              </a>
            </div>
          </div>
          <div className={styles.ctaVisual}>
            <div className={styles.ctaImage}>
              <div className={styles.imagePlaceholder}>
                <span>📞</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA; 