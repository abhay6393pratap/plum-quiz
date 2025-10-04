
function validateQuizSchema(questions) {
  if (!Array.isArray(questions) || questions.length === 0) {
    return false;
  }
  return questions.every(q => 
    q.id && typeof q.question === 'string' && 
    Array.isArray(q.options) && q.options.length === 4 && 
    q.options.every(opt => typeof opt.text === 'string' && typeof opt.isCorrect === 'boolean')
  );
}

export async function generateQuiz(topic) {
  console.log(`AI is generating 5 MCQs on: ${topic}`);

  await new Promise(resolve => setTimeout(resolve, 2500)); 

  try {

    const mockResponse = [
      { 
        id: 'q1',
        question: `What is the core principle of ${topic} research?`, 
        options: [{ text: "Principle A", isCorrect: true }, { text: "Principle B", isCorrect: false }, { text: "Principle C", isCorrect: false }, { text: "Principle D", isCorrect: false }]
      },
      { 
        id: 'q2', 
        question: `Which year saw a major breakthrough in ${topic}?`, 
        options: [{ text: "1995", isCorrect: false }, { text: "2010", isCorrect: true }, { text: "1980", isCorrect: false }, { text: "2020", isCorrect: false }]
      },
      { 
        id: 'q3', 
        question: `Define a key term in ${topic}.`, 
        options: [{ text: "Term X", isCorrect: true }, { text: "Term Y", isCorrect: false }, { text: "Term Z", isCorrect: false }, { text: "Term W", isCorrect: false }]
      },
      { 
        id: 'q4', 
        question: `What is a common misconception about ${topic}?`, 
        options: [{ text: "Misconception 1", isCorrect: false }, { text: "Misconception 2", isCorrect: false }, { text: "Misconception 3", isCorrect: true }, { text: "Misconception 4", isCorrect: false }]
      },
      { 
        id: 'q5', 
        question: `How does ${topic} impact modern society?`, 
        options: [{ text: "Impact 1", isCorrect: true }, { text: "Impact 2", isCorrect: false }, { text: "Impact 3", isCorrect: false }, { text: "Impact 4", isCorrect: false }]
      },
    ];
    if (!validateQuizSchema(mockResponse)) {
      throw new Error("Malformed AI response: The quiz structure is invalid or incomplete.");
    }

    return mockResponse;

  } catch (error) {
    console.error("Error generating quiz:", error);
    throw new Error(error.message || "Failed to generate quiz. Check network or AI service."); 
  }
}

export async function generateFeedback(score, total) {
  console.log(`AI is generating feedback for score: ${score}/${total}`);
  await new Promise(resolve => setTimeout(resolve, 1500)); 

  if (score === total) {
    return "Outstanding! Your knowledge on this topic is impeccable. You answered all questions correctly! ";
  } else if (score >= total * 0.6) {
    return "Great effort! You've got a solid understanding. Review the incorrect answers to sharpen your knowledge. ";
  } else {
    return "Good start! This topic has depth. Focus on the core concepts and try the quiz again. ";
  }
}
