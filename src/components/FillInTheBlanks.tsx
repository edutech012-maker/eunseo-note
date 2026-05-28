import { useState } from 'react';
import { FillInTheBlank } from '@/utils/types';

interface Props {
  items: FillInTheBlank[];
}

/**
 * 빈칸 뚫기 10문제 인터랙티브 컴포넌트
 * @param items 빈칸 문제 배열 (question, answer)
 */
export default function FillInTheBlanks({ items }: Props) {
  const [answers, setAnswers] = useState<string[]>(Array(items.length).fill(''));
  const [checked, setChecked] = useState(false);

  const handleCheck = () => setChecked(true);
  const handleReset = () => {
    setAnswers(Array(items.length).fill(''));
    setChecked(false);
  };

  const correct = checked ? answers.filter((a, i) => a.trim() === items[i].answer.trim()).length : 0;

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-purple-800">✏️ 빈칸 채우기 (단원 핵심 개념)</h3>
        {checked && (
          <span className="text-sm font-bold text-pink-600 bg-pink-50 px-3 py-1 rounded-full">
            {correct} / {items.length} 정답
          </span>
        )}
      </div>
      <div className="space-y-4">
        {items.map((item, idx) => {
          const isCorrect = checked && answers[idx].trim() === item.answer.trim();
          const isWrong = checked && answers[idx].trim() !== item.answer.trim();
          return (
            <div key={idx} className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-full bg-purple-100 text-purple-700 font-bold text-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <div className="flex-1">
                <p className="text-gray-700 text-sm leading-relaxed">
                  {item.question.split('___').map((part, i, arr) => (
                    <span key={i}>
                      {part}
                      {i < arr.length - 1 && (
                        <input
                          value={answers[idx]}
                          onChange={(e) => {
                            const next = [...answers];
                            next[idx] = e.target.value;
                            setAnswers(next);
                          }}
                          disabled={checked}
                          className={`fill-blank-input ${isCorrect ? 'correct' : ''} ${isWrong ? 'incorrect' : ''}`}
                        />
                      )}
                    </span>
                  ))}
                </p>
                {isWrong && (
                  <p className="text-xs text-red-500 mt-1">정답: {item.answer}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex gap-3 mt-6">
        {!checked ? (
          <button onClick={handleCheck} className="btn-primary text-sm py-2 px-5">채점하기</button>
        ) : (
          <button onClick={handleReset} className="btn-primary text-sm py-2 px-5">다시 풀기</button>
        )}
      </div>
    </div>
  );
}
