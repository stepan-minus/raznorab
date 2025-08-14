import React from 'react';
import { FaClock, FaDollarSign, FaBroom } from 'react-icons/fa';
import styles from './Advantages.module.css';

const Advantages = () => {
  const advantages = [
    {
      id: 1,
      icon: <FaClock />,
      title: 'Скорость',
      description: 'Приедем быстро и выполним работу за 1-2 дня',
      color: '#FF6B00'
    },
    {
      id: 2,
      icon: <FaDollarSign />,
      title: 'Честная цена',
      description: 'Фиксированная цена по телефону после оценки по фото/видео',
      color: '#28A745'
    },
    {
      id: 3,
      icon: <FaBroom />,
      title: 'Порядок',
      description: 'Оставляем после себя чистое помещение',
      color: '#007BFF'
    }
  ];

  return (
    <section id="advantages" className={`section ${styles.advantages}`}>
      <div className="container">
        <h2 className="section-title">Наши преимущества</h2>
        <div className={styles.advantagesGrid}>
          {advantages.map((advantage) => (
            <div key={advantage.id} className={styles.advantageCard}>
              <div 
                className={styles.advantageIcon}
                style={{ backgroundColor: advantage.color }}
              >
                {advantage.icon}
              </div>
              <div className={styles.advantageContent}>
                <h3 className={styles.advantageTitle}>{advantage.title}</h3>
                <p className={styles.advantageDescription}>{advantage.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Advantages; 