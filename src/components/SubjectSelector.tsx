import { Subject, SubjectInfo } from '@/utils/types';

const SUBJECTS: SubjectInfo[] = [
  { id: 'korean',  label: '국어',  emoji: '📖', color: 'border-rose-400 bg-rose-50 text-rose-700' },
  { id: 'english', label: '영어',  emoji: '🌍', color: 'border-blue-400 bg-blue-50 text-blue-700' },
  { id: 'math',    label: '수학',  emoji: '📐', color: 'border-green-400 bg-green-50 text-green-700' },
  { id: 'science', label: '과학',  emoji: '🔬', color: 'border-cyan-400 bg-cyan-50 text-cyan-700' },
  { id: 'history', label: '역사',  emoji: '🏛️', color: 'border-amber-400 bg-amber-50 text-amber-700' },
];

interface Props {
  selected: Subject | null;
  onChange: (subject: Subject) => void;
}

/**
 * 중학교 5개 과목 선택 버튼 컴포넌트
 * @param selected 현재 선택된 과목
 * @param onChange 과목 변경 핸들러
 */
export default function SubjectSelector({ selected, onChange }: Props) {
  return (
    <div>
      <h2 className="text-lg font-bold text-purple-800 mb-3">① 과목 선택</h2>
      <div className="flex flex-wrap gap-3">
        {SUBJECTS.map((subject) => (
          <button
            key={subject.id}
            onClick={() => onChange(subject.id)}
            className={`subject-btn ${subject.color} ${
              selected === subject.id ? 'active border-2' : 'border-2 opacity-70 hover:opacity-100'
            }`}
          >
            <span className="text-2xl">{subject.emoji}</span>
            <span>{subject.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
