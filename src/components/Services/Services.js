import React from 'react';
import { 
  FaHammer, 
  FaHardHat, 
  FaTrash, 
  FaHome, 
  FaTruck 
} from 'react-icons/fa';
import styles from './Services.module.css';

const Services = () => {
  const services = [
    {
      id: 1,
      icon: <FaHammer />,
      title: 'Слом перегородок',
      description: 'Быстро и аккуратно демонтируем любые межкомнатные перегородки'
    },
    {
      id: 2,
      icon: <FaHardHat />,
      title: 'Демонтаж бетонной стяжки',
      description: 'Профессиональный демонтаж бетонных конструкций любой сложности'
    },
    {
      id: 3,
      icon: <FaTrash />,
      title: 'Снятие старой плитки, паркета, штукатурки',
      description: 'Аккуратно удаляем старые отделочные материалы'
    },
    {
      id: 4,
      icon: <FaHome />,
      title: 'Подготовка квартиры к капитальному ремонту',
      description: 'Полная подготовка помещения для проведения ремонтных работ'
    },
    {
      id: 5,
      icon: <FaTruck />,
      title: 'Вынос и вывоз строительного мусора',
      description: 'Быстро выносим мусор и убираем помещение после работ'
    }
  ];

  return (
    <section id="services" className={`section ${styles.services}`}>
      <div className="container">
        <h2 className="section-title">Наши услуги</h2>
        <div className={styles.servicesGrid}>
          {services.map((service) => (
            <div key={service.id} className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                {service.icon}
              </div>
              <h3 className={styles.serviceTitle}>{service.title}</h3>
              <p className={styles.serviceDescription}>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services; 