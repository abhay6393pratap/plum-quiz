import React from 'react';
import { QuizProvider, useQuiz } from './state/QuizContext';
// Import all screen components
import TopicSelectionScreen from './screens/TopicSelectionScreen/TopicSelectionScreen';
import QuestionGenerationScreen from './screens/QuestionGenerationScreen/QuestionGenerationScreen';
import QuizActiveScreen from './screens/QuizActiveScreen/QuizActiveScreen';
import FeedbackScreen from './screens/FeedbackScreen/FeedbackScreen';
import './App.css'; // Global Styles

// --- 1. Navigation Logic Component (AppContent) ---
// This component determines which screen to display based on the global state.
const AppContent = () => {
  // Access the current state of the quiz flow
  const { state: { currentStep } } = useQuiz();

  // The 'switch' statement serves as the state-based router/navigation host.
  switch (currentStep) {
    case 'topicSelection':
      return <TopicSelectionScreen />;
    case 'generation':
      return <QuestionGenerationScreen />;
    case 'quizActive':
      return <QuizActiveScreen />;
    case 'feedback':
      return <FeedbackScreen />;
    default:
      // Fallback: always return to the initial screen if state is unexpected
      return <TopicSelectionScreen />; 
  }
};

// --- 2. Main App Component (Wrapper) ---
// This component wraps the entire application in the QuizProvider and provides the global layout.
const App = () => {
  return (
    // QuizProvider makes the state and dispatch actions available to all components
    <QuizProvider>
      <div className="app-container">
        <header className="app-header">
          <h1>AI-Generated Knowledge Quiz</h1>
        </header>
        <main className="app-main">
          {/* AppContent handles the dynamic screen switching */}
          <AppContent />
        </main>
      </div>
    </QuizProvider>
  );
};

export default App;
