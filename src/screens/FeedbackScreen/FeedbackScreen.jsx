// src/screens/FeedbackScreen/FeedbackScreen.js
import React, { useEffect, useState } from 'react';
import { useQuiz } from '../../state/QuizContext';
import { generateFeedback } from '../../api/aiService';
import Button from '../../components/Button/Button';
import Loader from '../../components/Loader/Loader';
import styles from './FeedbackScreen.module.css';

const FeedbackScreen = () => {
  // Get score, total questions, and the reset function from context
  const { state: { score, questions, selectedTopic }, resetQuiz } = useQuiz();
  const total = questions.length;
  
  const [feedback, setFeedback] = useState("Generating personalized AI feedback...");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFeedback = async () => {
      setIsLoading(true);
      try {
        // Call the AI service to generate a motivational/summary message based on the score
        const aiFeedback = await generateFeedback(score, total);
        setFeedback(aiFeedback);
      } catch (error) {
        console.error("Error generating feedback:", error);
        setFeedback("Could not generate detailed feedback due to an AI service error, but great job finishing the quiz!");
      } finally {
        setIsLoading(false);
      }
    };
    
    // Ensure we only fetch feedback once upon component mount
    if (total > 0) {
      fetchFeedback();
    }

    // Dependency array ensures this runs when score or total change (though they shouldn't change here)
  }, [score, total]); 

  return (
    <div className={styles.container}>
      <h2 className={styles.scoreTitle}>Quiz Completed! 🎉</h2>
      <p className={styles.topicSummary}>Topic: **{selectedTopic}**</p>

      <div className={styles.scoreBox}>
        Your Score: <span className={styles.score}>{score}/{total}</span>
      </div>

      <div className={styles.feedbackArea}>
        <h3>AI Feedback</h3>
        {isLoading ? (
          <Loader />
        ) : (
          <p className={styles.feedbackText}>{feedback}</p>
        )}
      </div>

      <Button onClick={resetQuiz} type="primary">
        Start a New Quiz
      </Button>
    </div>
  );
};

export default FeedbackScreen;