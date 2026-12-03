import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Markdown from './Markdown.jsx';

describe('Markdown rendering of note bodies', () => {
  it('shows a script tag written in a note as text and never runs it', () => {
    const { container } = render(<Markdown>{'Ngjitur: <script>alert("xss")</script> sigurohuni'}</Markdown>);

    expect(container.querySelector('script')).toBeNull();
    expect(container).toHaveTextContent('<script>alert("xss")</script>');
  });

  it('does not turn a javascript: link into a clickable link', () => {
    const { container } = render(<Markdown>{'[klik](javascript:alert(1))'}</Markdown>);

    expect(container.querySelector('a')).toBeNull();
    expect(screen.getByText('klik')).toBeInTheDocument();
  });

  it('makes an https link open in a new tab with safe rel', () => {
    render(<Markdown>{'[lidhje](https://example.com)'}</Markdown>);

    const link = screen.getByRole('link', { name: 'lidhje' });
    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders GitHub-style tables and task lists', () => {
    render(<Markdown>{'| Treguesi | Vlera |\n|---|---|\n| Të ardhurat | 42 |\n\n- [ ] Detyra'}</Markdown>);

    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: '42' })).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).toBeDisabled();
  });
});
