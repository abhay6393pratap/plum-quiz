// src/state/QuizContext.js
import React, { createContext, useReducer, useContext } from 'react';

// Define initial state
const initialState = {
  currentStep: 'topicSelection', // 'topicSelection', 'generation', 'quizActive', 'feedback'
  selectedTopic: null,
  questions: [],
  userAnswers: {}, // { questionId: selectedOptionText, ... }
  score: 0,
};

// Define action types
const ACTIONS = {
  SET_TOPIC: 'SET_TOPIC',
  SET_QUESTIONS: 'SET_QUESTIONS',
  SET_ANSWER: 'SET_ANSWER',
  CALCULATE_SCORE: 'CALCULATE_SCORE',
  RESET_QUIZ: 'RESET_QUIZ',
  SET_STEP: 'SET_STEP',
};

// Reducer function
function quizReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_TOPIC:
      return { ...initialState, selectedTopic: action.payload, currentStep: 'generation' };
    case ACTIONS.SET_QUESTIONS:
      return { ...state, questions: action.payload, currentStep: 'quizActive' };
    case ACTIONS.SET_ANSWER:
      return {
        ...state,
        userAnswers: {
          ...state.userAnswers,
          [action.payload.questionId]: action.payload.answer,
        },
      };
    case ACTIONS.CALCULATE_SCORE:
      let correctAnswers = 0;
      state.questions.forEach(q => {
        const userAnswer = state.userAnswers[q.id];
        const isCorrect = q.options.find(opt => opt.text === userAnswer && opt.isCorrect);
        if (isCorrect) {
          correctAnswers += 1;
        }
      });
      return { ...state, score: correctAnswers, currentStep: 'feedback' };
    case ACTIONS.SET_STEP:
      return { ...state, currentStep: action.payload };
    case ACTIONS.RESET_QUIZ:
      return initialState;
    default:
      return state;
  }
}

// Create Context
const QuizContext = createContext();

// Context Provider Component
export const QuizProvider = ({ children }) => {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  // Actions for components to use
  const value = {
    state,
    selectTopic: (topic) => dispatch({ type: ACTIONS.SET_TOPIC, payload: topic }),
    setQuestions: (questions) => dispatch({ type: ACTIONS.SET_QUESTIONS, payload: questions }),
    setAnswer: (questionId, answer) => dispatch({ type: ACTIONS.SET_ANSWER, payload: { questionId, answer } }),
    submitQuiz: () => dispatch({ type: ACTIONS.CALCULATE_SCORE }),
    resetQuiz: () => dispatch({ type: ACTIONS.RESET_QUIZ }),
  };

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
};

// Custom Hook to use the Quiz Context
export const useQuiz = () => useContext(QuizContext);