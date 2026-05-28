import { render, screen, fireEvent } from '@testing-library/react';
import SubjectSelector from '../SubjectSelector';

describe('SubjectSelector', () => {
  it('5개 과목 버튼을 렌더링한다', () => {
    render(<SubjectSelector selected={null} onChange={() => {}} />);
    expect(screen.getByText('국어')).toBeInTheDocument();
    expect(screen.getByText('영어')).toBeInTheDocument();
    expect(screen.getByText('수학')).toBeInTheDocument();
    expect(screen.getByText('과학')).toBeInTheDocument();
    expect(screen.getByText('역사')).toBeInTheDocument();
  });

  it('과목 클릭 시 onChange가 호출된다', () => {
    const onChange = jest.fn();
    render(<SubjectSelector selected={null} onChange={onChange} />);
    fireEvent.click(screen.getByText('수학'));
    expect(onChange).toHaveBeenCalledWith('math');
  });
});
