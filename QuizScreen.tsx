import React, { useState } from 'react';
import type { QuizQuestion } from '../data/quizData';

interface QuizScreenProps {
  questions: QuizQuestion[];
  onFinish: (score: number) => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({ questions, onFinish }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentQuestion = questions[currentIndex];
  const progressPercentage = ((currentIndex) / questions.length) * 100;

  const handleOptionSelect = (option: string) => {
    if (selectedOption || isTransitioning) return; // 이미 선택했거나 넘어가는 중이면 무시
    
    setSelectedOption(option);
    const correct = option === currentQuestion.answer;
    setIsCorrect(correct);
    
    if (correct) {
      setScore(prev => prev + 1);
    }

    setIsTransitioning(true);

    // 1.5초 대기 후 다음 문제로
    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setSelectedOption(null);
        setIsCorrect(null);
        setIsTransitioning(false);
      } else {
        onFinish(score + (correct ? 1 : 0));
      }
    }, 1500);
  };

  const getButtonClass = (option: string) => {
    if (!selectedOption) return 'choice-btn';
    if (option === currentQuestion.answer) return 'choice-btn correct';
    if (option === selectedOption && !isCorrect) return 'choice-btn wrong';
    return 'choice-btn';
  };

  return (
    <div className="screen-container">
      <div className="progress-container">
        <div 
          className="progress-bar" 
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
      
      <h2>문제 {currentIndex + 1} / {questions.length}</h2>
      
      <div className="quiz-question-text">
        이 그림(아이콘)의 알맞은 이름이나 기능은 무엇일까요?
      </div>
      
      <div className="icon-box">
        {currentQuestion.imageUrl ? (
          <img src={currentQuestion.imageUrl} alt={currentQuestion.iconName} />
        ) : (
          currentQuestion.iconComponent
        )}
      </div>

      <div className="choices-grid">
        {currentQuestion.options.map((option, idx) => (
          <button
            key={idx}
            className={getButtonClass(option)}
            onClick={() => handleOptionSelect(option)}
            disabled={selectedOption !== null}
          >
            {option}
          </button>
        ))}
      </div>

      <div className={`feedback-text ${isCorrect === true ? 'correct' : isCorrect === false ? 'wrong' : ''}`}>
        {isCorrect === true && '🎉 정답입니다!'}
        {isCorrect === false && '😢 아쉽네요. 오답입니다.'}
      </div>
    </div>
  );
};
