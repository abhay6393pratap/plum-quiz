// src/components/QuizQuestion/QuizQuestion.js
import React from 'react';
import styles from './QuizQuestion.module.css';

/**
 * Reusable component to display a single Multiple Choice Question (MCQ).
 * @param {object} props - Component props.
 * @param {string} props.question - The question text.
 * @param {Array<object>} props.options - Array of option objects {text: string, isCorrect: boolean}.
 * @param {number} props.questionNumber - The current index (1-based).
 * @param {number} props.totalQuestions - Total number of questions.
 * @param {string} props.selectedAnswer - The text of the option currently selected by the user.
 * @param {function} props.onAnswerSelect - Callback function when an option is clicked.
 */
const QuizQuestion = ({ question, options, questionNumber, totalQuestions, selectedAnswer, onAnswerSelect }) => {
  
  return (
    <div className={styles.questionCard}>
      <h4>Question {questionNumber} of {totalQuestions}</h4>
      <p className={styles.questionText}>{question}</p>
      
      <div className={styles.optionsGrid}>
        {options.map((option, index) => (
          <div
            key={index}
            className={`${styles.option} ${selectedAnswer === option.text ? styles.selected : ''}`}
            onClick={() => onAnswerSelect(option.text)}
          >
            {option.text}
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuizQuestion;