import type { NextApiRequest, NextApiResponse } from 'next';
import OpenAI from 'openai';
import { logger } from '@/utils/logger';
import { AnalysisResult } from '@/utils/types';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SUBJECT_NAMES: Record<string, string> = {
  korean: '국어',
  english: '영어',
  math: '수학',
  science: '과학',
  history: '역사',
};

/**
 * 문제 이미지 분석 API
 * POST body: { imageBase64: string, subject: string, count: number }
 */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<AnalysisResult | { error: string }>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { imageBase64, subject, count } = req.body;

  if (!imageBase64 || !subject) {
    return res.status(400).json({ error: '이미지와 과목을 선택해주세요.' });
  }

  const subjectName = SUBJECT_NAMES[subject] ?? subject;
  logger.info(`분석 요청: 과목=${subjectName}, 문제수=${count}`);

  const prompt = `당신은 대한민국 중학교 ${subjectName} 전문 선생님입니다.
업로드된 문제 이미지를 분석하여 아래 JSON 형식으로 정확하게 응답하세요.

필수 응답 형식:
{
  "topic": "문제의 단원명/주제 (예: 2차 방정식, 광합성, 조선 전기)",
  "conceptAnalysis": "문제에서 다루는 핵심 개념 설명 (학생이 이해하기 쉽게 300자 이내)",
  "relatedConcepts": ["개념1", "개념2", "개념3", "개념4", "개념5"],
  "unitSummary": "해당 단원의 중점 개념 요약 (시험에 자주 나오는 핵심 내용 위주, 500자 이내)",
  "fillInTheBlanks": [
    {"question": "___는 빛에너지를 이용해 양분을 만드는 과정이다.", "answer": "광합성"},
    ...총 10개
  ],
  "similarProblems": [
    {
      "question": "문제 내용",
      "options": ["선택지1", "선택지2", "선택지3", "선택지4"],
      "answer": "정답 선택지 텍스트",
      "explanation": "정답 해설 (왜 맞는지 학생이 이해할 수 있도록)"
    },
    ...총 ${count}개
  ]
}

주의사항:
- fillInTheBlanks의 question에는 반드시 ___를 포함해주세요.
- similarProblems는 업로드한 문제와 유사한 유형으로 만들어주세요.
- 모든 내용은 한국어로 작성하세요 (영어 과목 제외).
- JSON 형식 외 다른 텍스트는 절대 포함하지 마세요.`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: { url: `data:image/jpeg;base64,${imageBase64}`, detail: 'high' },
            },
            { type: 'text', text: prompt },
          ],
        },
      ],
      response_format: { type: 'json_object' },
      max_tokens: 4096,
    });

    const raw = response.choices[0].message.content ?? '{}';
    logger.info('GPT 응답 수신 완료');
    const result = JSON.parse(raw) as AnalysisResult;
    return res.status(200).json(result);
  } catch (err) {
    logger.error('GPT 분석 오류', err);
    return res.status(500).json({ error: '문제 분석 중 오류가 발생했습니다. 다시 시도해주세요.' });
  }
}

export const config = {
  api: { bodyParser: { sizeLimit: '10mb' } },
};
