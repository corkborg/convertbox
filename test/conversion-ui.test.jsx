import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import BeautifyJSONPipeline from '@/components/pipeline/beautify-json-pipeline';
import { InputWait } from '@/components/molecules/inputSingleWait';
import { TableView } from '@/components/molecules/tableview';

test('updates the read-only JSON output when the source or indentation changes', () => {
  render(<BeautifyJSONPipeline />);
  const input = screen.getByRole('textbox', { name: '入力JSON' });
  const output = screen.getByRole('textbox', { name: '整形済みJSON' });

  fireEvent.change(input, { target: { value: '{"x":1}' } });
  expect(output).toHaveValue('{\n  "x": 1\n}');
  expect(output).toHaveAttribute('readonly');
  fireEvent.click(screen.getByRole('radio', { name: '4スペース' }));
  expect(output).toHaveValue('{\n    "x": 1\n}');

  fireEvent.change(input, { target: { value: '{' } });
  expect(output).toHaveValue('');
  expect(screen.getByRole('alert')).not.toBeEmptyDOMElement();
});

test('query submission uses the displayed query after a table selection', () => {
  const submit = jest.fn();
  const renderQuery = value => <InputWait value={value} onChange={() => {}} onRun={() => submit(value)} disabled={false} />;
  const { rerender } = render(renderQuery('SELECT 1'));
  rerender(renderQuery('SELECT * FROM "a b" LIMIT 100'));
  expect(screen.getByRole('textbox', { name: 'SQLクエリ' })).toHaveValue('SELECT * FROM "a b" LIMIT 100');
  fireEvent.click(screen.getByRole('button', { name: '実行' }));
  expect(submit).toHaveBeenCalledWith('SELECT * FROM "a b" LIMIT 100');
});

test('supports keyboard-focusable table selection and reports a copy failure', async () => {
  const select = jest.fn();
  render(<TableView records={[[ 'example' ]]} revision="test" onClick={select} />);
  const tableButton = screen.getByRole('button', { name: 'example' });
  tableButton.focus();
  expect(tableButton).toHaveFocus();
  fireEvent.click(tableButton);
  expect(select).toHaveBeenCalledWith(0);
  fireEvent.click(screen.getByRole('button', { name: 'クリップボードにコピー' }));
  expect(await screen.findByRole('alert')).toHaveTextContent('コピーできませんでした');
});
