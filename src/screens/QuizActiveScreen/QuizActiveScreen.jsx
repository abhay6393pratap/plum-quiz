// src/screens/QuizActiveScreen/QuizActiveScreen.js
import React, { useState } from 'react';
import { useQuiz } from '../../state/QuizContext';
import QuizQuestion from '../../components/QuizQuestion/QuizQuestion';
import Button from '../../components/Button/Button';
import styles from './QuizActiveScreen.module.css';

const QuizActiveScreen = () => {
  const { 
    state: { questions, userAnswers }, 
    setAnswer, 
    submitQuiz 
  } = useQuiz();

  // Local state to track which question the user is currently viewing
  const [currentQIndex, setCurrentQIndex] = useState(0);

  const currentQuestion = questions[currentQIndex];
  const totalQuestions = questions.length;
  const isLastQuestion = currentQIndex === totalQuestions - 1;

  // Handler for selecting an answer for the current question
  const handleAnswerSelect = (answer) => {
    setAnswer(currentQuestion.id, answer);
  };

  // Handler for moving to the next question or submitting
  const handleNext = () => {
    if (isLastQuestion) {
      // If it's the last question, submit the quiz
      submitQuiz(); // Triggers state change to 'feedback' (Screen 4)
    } else {
      // Otherwise, move to the next question
      setCurrentQIndex(prev => prev + 1);
    }
  };

  // Handler for moving to the previous question
  const handlePrevious = () => {
    if (currentQIndex > 0) {
      setCurrentQIndex(prev => prev - 1);
    }
  };

  // Check if the current question has an answer selected
  const selectedAnswer = userAnswers[currentQuestion.id];
  
  // Calculate progress for the progress bar
  const progressPercent = ((currentQIndex + 1) / totalQuestions) * 100;

  // Guardrail: Ensure questions exist before rendering
  if (!currentQuestion) {
    return <div className={styles.container}>Loading questions...</div>;
  }

  return (
    <div className={styles.container}>
      {/* Progress Bar */}
      <div className={styles.progressBar}>
        <div style={{ width: `${progressPercent}%` }} className={styles.progressFill}></div>
      </div>
      
      {/* The current question component */}
      <QuizQuestion
        question={currentQuestion.question}
        options={currentQuestion.options}
        questionNumber={currentQIndex + 1}
        totalQuestions={totalQuestions}
        selectedAnswer={selectedAnswer}
        onAnswerSelect={handleAnswerSelect}
      />

      {/* Navigation Controls */}
      <div className={styles.navigationControls}>
        <Button 
          onClick={handlePrevious} 
          disabled={currentQIndex === 0} 
          type="secondary"
        >
          &larr; Previous
        </Button>
        <Button 
          onClick={handleNext} 
          // Disable Next/Submit button if no answer is selected for the current question
          disabled={!selectedAnswer} 
          type="primary"
        >
          {isLastQuestion ? 'Submit Quiz' : 'Next Question &rarr;'}
        </Button>
      </div>
    </div>
  );
};

export default QuizActiveScreen;