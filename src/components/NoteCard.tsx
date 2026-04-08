import React from 'react';
import { NoteCardProps } from '../types/note.types';

/**
 * Карточка одной заметки с кнопкой удаления
 * @param note - объект заметки
 * @param onDelete - колбэк для удаления
 */
function NoteCard({ note, onDelete }: NoteCardProps) {
  return (
    <div className="note-card">
      <div className="note-content">
        {note.content}
      </div>
      <button 
        className="delete-btn"
        onClick={() => onDelete(note.id)}
        title="Удалить заметку"
      >
        ✘
      </button>
    </div>
  );
}

export default NoteCard;