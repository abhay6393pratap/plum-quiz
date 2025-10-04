
import React from 'react';
import styles from './Button.module.css';

const Button = ({ children, onClick, type = 'primary', disabled = false }) => {
  const className = `${styles.button} ${styles[type]}`;

  return (
    <button className={className} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
};

export default Button;