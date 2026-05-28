import { useState } from 'react';
import Head from 'next/head';
import SubjectSelector from '@/components/SubjectSelector';
import ImageUploader from '@/components/ImageUploader';
import ProblemCountSelector from '@/components/ProblemCountSelector';
import AnalysisResultView from '@/components/AnalysisResult';
import { Subject, AnalysisResult } from '@/utils/types';
import { logger } from '@/utils/logger';

/**
 * 은서의 오답노트 메인 페이지
 */
export default function Home() {
  const [subject, setSubject] = useState<Subject | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [count, setCount] = useState(3);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  /** @param base64 이미지 base64 데이터 @param previewUrl 미리보기 URL */
  const handleImageSelect = (base64: string, previewUrl: string) => {
    setImageBase64(base64);
    setPreview(previewUrl);
    setResult(null);
    setError(null);
  };

  const handleGenerate = async () => {
    if (!subject) { setError('과목을 선택해주세요.'); return; }
    if (!imageBase64) { setError('문제 사진을 업로드해주세요.'); return; }

    setLoading(true);
    setError(null);
    setResult(null);
    logger.info('문제 생성 요청 시작');

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64, subject, count }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? '오류가 발생했습니다.');
        return;
      }

      setResult(data as AnalysisResult);
    } catch (err) {
      logger.error('API 요청 실패', err);
      setError('서버 연결에 실패했습니다. 다시 시도해주세요.');
    } finally {
      setLoading(false);
    }
  };

  const canGenerate = !!subject && !!imageBase64 && !loading;

  return (
    <>
      <Head>
        <title>은서의 오답노트</title>
        <meta name="description" content="AI가 문제를 분석하고 유사 문제를 생성해드립니다" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen py-10 px-4">
        <div className="max-w-2xl mx-auto">
          {/* 헤더 */}
          <div className="text-center mb-6">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              은서의 오답노트 📝
            </h1>
            <p className="text-gray-500 mt-2 text-sm">
              문제 사진을 올리면 AI가 분석하고 유사 문제를 만들어 드려요!
            </p>
          </div>

          <div className="flex-1 min-w-0">

          {/* 입력 카드 */}
          <div className="card space-y-7">
            <SubjectSelector selected={subject} onChange={setSubject} />
            <ImageUploader onImageSelect={handleImageSelect} preview={preview} />
            <ProblemCountSelector count={count} onChange={setCount} />

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
                ⚠️ {error}
              </div>
            )}

            <button
              onClick={handleGenerate}
              disabled={!canGenerate}
              className="btn-primary w-full text-base py-4"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  AI가 분석 중입니다... (20~40초 소요)
                </span>
              ) : (
                '✨ 문제 생성하기'
              )}
            </button>
          </div>

          {/* 결과 */}
          {result && <AnalysisResultView result={result} />}
          </div>
        </div>

      </main>
    </>
  );
}
