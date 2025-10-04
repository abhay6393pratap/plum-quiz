
import React from 'react';
import styles from './Card.module.css';

/** 
 * Reusable Card component for consistent layout containers on screens.
 * @param {object} props - Component props.
 * @param {React.ReactNode} props.children - The content to be rendered inside the card.
 */
const Card = ({ children }) => {
  return (
    <div className={styles.card}>
      {children}
    </div>
  );
};

export default Card;