interface Props {
  count: number;
  onChange: (count: number) => void;
}

const COUNT_OPTIONS = [1, 2, 3, 5, 7, 10];

/**
 * 생성할 유사 문제 개수 선택 컴포넌트
 * @param count 현재 선택된 개수
 * @param onChange 개수 변경 핸들러
 */
export default function ProblemCountSelector({ count, onChange }: Props) {
  return (
    <div>
      <h2 className="text-lg font-bold text-purple-800 mb-3">③ 생성할 문제 개수</h2>
      <div className="flex gap-2 flex-wrap">
        {COUNT_OPTIONS.map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`w-12 h-12 rounded-xl font-bold text-sm transition-all duration-200
              ${count === n
                ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-md scale-110'
                : 'bg-white border-2 border-purple-200 text-purple-600 hover:border-purple-400'
              }`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
