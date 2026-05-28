import { render, screen, fireEvent } from '@testing-library/react';
import ProblemCountSelector from '../ProblemCountSelector';

describe('ProblemCountSelector', () => {
  it('개수 옵션들을 렌더링한다', () => {
    render(<ProblemCountSelector count={3} onChange={() => {}} />);
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
  });

  it('버튼 클릭 시 onChange가 호출된다', () => {
    const onChange = jest.fn();
    render(<ProblemCountSelector count={3} onChange={onChange} />);
    fireEvent.click(screen.getByText('5'));
    expect(onChange).toHaveBeenCalledWith(5);
  });
});
