// src/screens/TopicSelectionScreen/TopicSelectionScreen.js
import React from 'react';
import { useQuiz } from '../../state/QuizContext';
import styles from './TopicSelectionScreen.module.css'; 

// Define the available quiz topics
const TOPICS = [
  'Wellness', 
  'Tech Trends', 
  'Global History', 
  'Space Exploration'
];

const TopicSelectionScreen = () => {
  const { selectTopic } = useQuiz();

  return (
    <div className={styles.container}>
      <h2>🚀 Select Your Quiz Topic</h2>
      <p>Choose a category and our AI will instantly generate 5 multiple-choice questions for you.</p>
      <div className={styles.topicGrid}>
        {TOPICS.map(topic => (
          <div 
            key={topic} 
            className={styles.topicCard}
            // Calling selectTopic triggers the state change to 'generation' (Screen 2)
            onClick={() => selectTopic(topic)}
          >
            {topic}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopicSelectionScreen;