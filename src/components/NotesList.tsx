import React from 'react';
import NoteCard from './NoteCard';
import { NotesListProps } from '../types/note.types';

/**
 * Список всех заметок
 * @param notes - массив заметок
 * @param onDelete - колбэк для удаления
 * @param loading - состояние загрузки
 */
function NotesList({ notes, onDelete, loading = false }: NotesListProps) {
  if (loading) {
    return <div className="loading">Загрузка заметок...</div>;
  }

  if (notes.length === 0) {
    return (
      <div className="empty-state">
        Нет заметок. Добавьте первую заметку!
      </div>
    );
  }

  return (
    <div className="notes-list">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default NotesList;