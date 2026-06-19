import { useState } from 'react';
import { StartScreen } from './components/StartScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { quizData } from './data/quizData';

type ScreenState = 'START' | 'QUIZ' | 'RESULT';

function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenState>('START');
  const [user, setUser] = useState({ name: '', email: '' });
  const [finalScore, setFinalScore] = useState(0);

  const handleStart = (name: string, email: string) => {
    setUser({ name, email });
    setCurrentScreen('QUIZ');
  };

  const handleFinishQuiz = (score: number) => {
    setFinalScore(score);
    setCurrentScreen('RESULT');
  };

  const handleRestart = () => {
    setUser({ name: '', email: '' });
    setFinalScore(0);
    setCurrentScreen('START');
  };

  return (
    <>
      {currentScreen === 'START' && (
        <StartScreen onStart={handleStart} />
      )}
      
      {currentScreen === 'QUIZ' && (
        <QuizScreen 
          questions={quizData} 
          onFinish={handleFinishQuiz} 
        />
      )}
      
      {currentScreen === 'RESULT' && (
        <ResultScreen 
          name={user.name}
          email={user.email}
          score={finalScore}
          total={quizData.length}
          onRestart={handleRestart}
        />
      )}
    </>
  );
}

export default App;
