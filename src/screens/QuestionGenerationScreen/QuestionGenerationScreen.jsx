// src/screens/QuestionGenerationScreen/QuestionGenerationScreen.js
import React, { useEffect, useState } from 'react';
import { useQuiz } from '../../state/QuizContext';
import { generateQuiz } from '../../api/aiService';
import Loader from '../../components/Loader/Loader';

const QuestionGenerationScreen = () => {
  // Destructure selectedTopic, and the functions to update state
  const { 
    state: { selectedTopic }, 
    setQuestions, 
    resetQuiz 
  } = useQuiz();
  
  const [error, setError] = useState(null);

  useEffect(() => {
    // Inner function to handle async operations
    const fetchQuiz = async () => {
      setError(null); // Clear previous errors
      try {
        // AI call: This is where the loading state is relevant
        const questions = await generateQuiz(selectedTopic);
        
        // Success: Update the quiz state and automatically transition to 'quizActive'
        setQuestions(questions); 
        
      } catch (err) {
        // Handle error/retry if malformed response or network failure
        console.error("Quiz generation failed:", err);
        setError(err.message || "The AI failed to generate the quiz. Please try again.");
      }
    };

    if (selectedTopic) {
      fetchQuiz();
    }
  }, [selectedTopic, setQuestions, resetQuiz]); // Depend on selectedTopic and state setters

  // 1. Error State (Guardrail/Exit Condition)
  if (error) {
    return (
      <div style={{ padding: '40px', textAlign: 'center', maxWidth: '600px', margin: 'auto' }}>
        <h3>🚨 Quiz Generation Failed</h3>
        <p style={{ color: '#dc3545', fontWeight: 'bold' }}>{error}</p>
        <p>This may happen if the AI response is malformed or if there was a network issue. You can go back and try again.</p>
        <button 
            onClick={resetQuiz} 
            style={{padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '20px', fontWeight: 'bold'}}>
            Choose a New Topic
        </button>
      </div>
    );
  }

  // 2. Loading State (Handling async with loading indicators)
  return (
    <div style={{minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Loader /> 
    </div>
  );
};

export default QuestionGenerationScreen;