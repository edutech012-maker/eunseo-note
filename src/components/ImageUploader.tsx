import { useRef, useState, DragEvent, ChangeEvent } from 'react';

interface Props {
  onImageSelect: (base64: string, preview: string) => void;
  preview: string | null;
}

/**
 * 문제 사진 업로드 (드래그앤드롭 / 파일 선택) 컴포넌트
 * @param onImageSelect base64 인코딩된 이미지와 미리보기 URL 전달
 * @param preview 현재 미리보기 이미지 URL
 */
export default function ImageUploader({ onImageSelect, preview }: Props) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  /** @param file 이미지 파일을 base64로 변환 */
  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      const base64 = dataUrl.split(',')[1];
      onImageSelect(base64, dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  return (
    <div>
      <h2 className="text-lg font-bold text-purple-800 mb-3">② 문제 사진 업로드</h2>
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all duration-200
          ${dragging ? 'border-purple-500 bg-purple-50' : 'border-purple-300 hover:border-purple-400 hover:bg-purple-50/50'}`}
      >
        {preview ? (
          <div className="flex flex-col items-center gap-3">
            <img src={preview} alt="업로드된 문제" className="max-h-64 rounded-xl object-contain shadow" />
            <p className="text-sm text-purple-400">클릭하거나 드래그하여 변경</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 py-6">
            <span className="text-5xl">📸</span>
            <p className="font-medium text-purple-600">문제 사진을 여기에 드래그하거나 클릭하세요</p>
            <p className="text-sm text-gray-400">JPG, PNG, HEIC 지원</p>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleChange}
        />
      </div>
    </div>
  );
}
