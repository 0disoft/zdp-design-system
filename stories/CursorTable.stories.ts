import type { Meta, StoryObj } from '@storybook/svelte-vite';
import { expect, fireEvent, within } from 'storybook/test';
import CursorTable from './CursorTable.svelte';

const meta = {
  title: 'Design System/Components/Cursor Table',
  component: CursorTable
} satisfies Meta<typeof CursorTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PageNavigation: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const table = within(canvas.getByRole('table', { name: '검토 항목' }));
    const navigation = within(canvas.getByRole('navigation', { name: '검토 목록 페이지' }));
    const next = navigation.getByRole('button', { name: '다음' });
    const previous = navigation.getByRole('button', { name: '이전' });
    const row = (number: number) => table.findByRole('rowheader', { name: `점검 항목 ${number}` });

    await expect(previous).toHaveAttribute('aria-disabled', 'true');
    await expect(table.getAllByRole('rowheader')).toHaveLength(50);
    await fireEvent.click(table.getByRole('checkbox', { name: '점검 항목 1 선택' }));
    await expect(canvas.getByText('1개 선택됨')).toBeInTheDocument();

    await fireEvent.click(canvas.getByRole('button', { name: '다음 조회 실패 시뮬레이션' }));
    next.focus();
    await fireEvent.click(next);
    await expect(next).toHaveAttribute('aria-disabled', 'true');
    await expect(next).toHaveFocus();
    await expect(navigation.getByRole('status')).toHaveTextContent('목록을 불러오는 중');
    await fireEvent.click(next);
    await expect(await canvas.findByRole('alert')).toBeInTheDocument();
    await expect(table.getByRole('checkbox', { name: '점검 항목 1 선택' })).toBeChecked();

    await fireEvent.click(canvas.getByRole('button', { name: '조회 다시 시도' }));
    await row(51);
    await expect(table.getAllByRole('rowheader')).toHaveLength(50);
    await expect(canvas.queryByText('1개 선택됨')).not.toBeInTheDocument();
    await fireEvent.click(next);
    await row(101);
    await expect(table.getAllByRole('rowheader')).toHaveLength(20);
    await expect(next).toHaveAttribute('aria-disabled', 'true');
    await fireEvent.click(next);
    await fireEvent.click(previous);
    await row(51);

    const sort = table.getByRole('button', { name: /항목 번호/ });
    await fireEvent.click(sort);
    await row(120);
    await expect(table.getByRole('columnheader', { name: /항목 번호/ })).toHaveAttribute('aria-sort', 'descending');
    await expect(previous).toHaveAttribute('aria-disabled', 'true');
    await expect(table.getAllByRole('rowheader')).toHaveLength(50);
  }
};
