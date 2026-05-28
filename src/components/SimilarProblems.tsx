import { useState } from 'react';
import { SimilarProblem } from '@/utils/types';

interface Props {
  problems: SimilarProblem[];
}

/**
 * AI가 생성한 유사 문제 목록 컴포넌트
 * @param problems 유사 문제 배열
 */
export default function SimilarProblems({ problems }: Props) {
  const [selected, setSelected] = useState<(string | null)[]>(Array(problems.length).fill(null));
  const [revealed, setRevealed] = useState<boolean[]>(Array(problems.length).fill(false));

  const handleSelect = (pIdx: number, option: string) => {
    if (revealed[pIdx]) return;
    const next = [...selected];
    next[pIdx] = option;
    setSelected(next);
  };

  const handleReveal = (pIdx: number) => {
    const next = [...revealed];
    next[pIdx] = true;
    setRevealed(next);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-purple-800">🎯 유사 문제 ({problems.length}개)</h3>
      {problems.map((problem, pIdx) => (
        <div key={pIdx} className="card">
          <div className="flex items-start gap-3 mb-4">
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white font-bold text-sm flex items-center justify-center flex-shrink-0">
              {pIdx + 1}
            </span>
            <p className="text-gray-800 font-medium leading-relaxed">{problem.question}</p>
          </div>

          {problem.options && problem.options.length > 0 && (
            <div className="space-y-2 ml-11 mb-4">
              {problem.options.map((opt, oIdx) => {
                const isSelected = selected[pIdx] === opt;
                const isCorrect = revealed[pIdx] && opt === problem.answer;
                const isWrong = revealed[pIdx] && isSelected && opt !== problem.answer;
                return (
                  <button
                    key={oIdx}
                    onClick={() => handleSelect(pIdx, opt)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl border-2 text-sm transition-all duration-200
                      ${isCorrect ? 'border-green-400 bg-green-50 text-green-700 font-medium' : ''}
                      ${isWrong ? 'border-red-400 bg-red-50 text-red-600' : ''}
                      ${!isCorrect && !isWrong && isSelected ? 'border-purple-400 bg-purple-50' : ''}
                      ${!isCorrect && !isWrong && !isSelected ? 'border-gray-200 hover:border-purple-300 hover:bg-purple-50/50' : ''}
                    `}
                  >
                    <span className="font-semibold mr-2 text-purple-500">
                      {['①', '②', '③', '④'][oIdx]}
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>
          )}

          {!revealed[pIdx] ? (
            <button
              onClick={() => handleReveal(pIdx)}
              className="ml-11 text-sm text-purple-500 underline hover:text-purple-700"
            >
              정답 및 해설 보기
            </button>
          ) : (
            <div className="ml-11 mt-3 p-3 bg-purple-50 rounded-xl text-sm">
              <p className="font-bold text-purple-700 mb-1">✅ 정답: {problem.answer}</p>
              <p className="text-gray-600 leading-relaxed">{problem.explanation}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
