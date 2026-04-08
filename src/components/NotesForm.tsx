import React, { useState } from 'react';
import { NotesFormProps } from '../types/note.types';

/**
 * Форма для добавления новой заметки
 * @param onAdd - колбэк для добавления заметки
 * @param loading - состояние загрузки
 */
function NotesForm({ onAdd, loading = false }: NotesFormProps) {
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Валидация: запрет пустого текста
    if (!content.trim()) {
      alert('Введите текст заметки');
      return;
    }
    
    onAdd(content.trim());
    setContent(''); // Очищаем форму
  };

  return (
    <form className="notes-form" onSubmit={handleSubmit}>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Введите текст заметки..."
        rows={4}
        disabled={loading}
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Добавление...' : 'Добавить'}
      </button>
    </form>
  );
}

export default NotesForm;