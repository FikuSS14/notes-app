import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import NotesForm from './components/NotesForm';
import NotesList from './components/NotesList';
import { Note } from './types/note.types';

// API URL
const API_URL = 'http://localhost:7070/notes';

/**
 * Главный компонент приложения
 * Управляет заметками и HTTP-запросами
 */
function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Загрузка списка заметок
  const fetchNotes = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }
      const data = await response.json();
      setNotes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка загрузки заметок');
      console.error('Ошибка при загрузке:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Добавление заметки
  const addNote = async (content: string) => {
    setLoading(true);
    setError(null);
    
    try {
      // Сначала создаём новую заметку
      const newNote = {
        content,
      };
      
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newNote),
      });
      
      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }
      
      // После успешного добавления обновляем список
      await fetchNotes();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка добавления заметки');
      console.error('Ошибка при добавлении:', err);
    } finally {
      setLoading(false);
    }
  };

  // Удаление заметки
  const deleteNote = async (id: number) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }
      
      // После успешного удаления обновляем список
      await fetchNotes();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка удаления заметки');
      console.error('Ошибка при удалении:', err);
    } finally {
      setLoading(false);
    }
  };

  // Загружаем заметки при монтировании
  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  return (
    <div className="app">
      <h1>Заметки</h1>
      
      <div className="header-actions">
        <button 
          className="refresh-btn"
          onClick={fetchNotes}
          disabled={loading}
          title="Обновить список"
        >
          Обновить
        </button>
      </div>
      
      {error && (
        <div className="error-message">
          Ошибка: {error}
        </div>
      )}
      
      <NotesForm onAdd={addNote} loading={loading} />
      <NotesList notes={notes} onDelete={deleteNote} loading={loading} />
    </div>
  );
}

export default App;