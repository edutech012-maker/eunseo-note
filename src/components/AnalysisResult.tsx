import { AnalysisResult } from '@/utils/types';
import FillInTheBlanks from './FillInTheBlanks';
import SimilarProblems from './SimilarProblems';

interface Props {
  result: AnalysisResult;
}

/**
 * GPT 분석 결과 전체 표시 컴포넌트
 * @param result 분석 결과 데이터
 */
export default function AnalysisResultView({ result }: Props) {
  return (
    <div className="space-y-6 mt-8">
      {/* 주제 분석 */}
      <div className="card">
        <h3 className="text-lg font-bold text-purple-800 mb-3">📌 주제 분석</h3>
        <div className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-bold px-4 py-1.5 rounded-full mb-3">
          {result.topic}
        </div>
        <p className="text-gray-700 text-sm leading-relaxed">{result.conceptAnalysis}</p>
      </div>

      {/* 관련 개념 */}
      <div className="card">
        <h3 className="text-lg font-bold text-purple-800 mb-3">💡 관련 개념</h3>
        <div className="flex flex-wrap gap-2">
          {result.relatedConcepts.map((concept, idx) => (
            <span key={idx} className="bg-purple-100 text-purple-700 text-sm font-medium px-3 py-1.5 rounded-lg">
              {concept}
            </span>
          ))}
        </div>
      </div>

      {/* 단원 핵심 개념 요약 */}
      <div className="card border-l-4 border-l-pink-400">
        <h3 className="text-lg font-bold text-purple-800 mb-3">📚 단원 핵심 개념 요약</h3>
        <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">{result.unitSummary}</p>
      </div>

      {/* 빈칸 채우기 */}
      {result.fillInTheBlanks && result.fillInTheBlanks.length > 0 && (
        <FillInTheBlanks items={result.fillInTheBlanks} />
      )}

      {/* 유사 문제 */}
      {result.similarProblems && result.similarProblems.length > 0 && (
        <SimilarProblems problems={result.similarProblems} />
      )}
    </div>
  );
}
