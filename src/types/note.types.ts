/**
 * Тип для заметки
 */
export interface Note {
    id: number;
    content: string;
  }
  
  /**
   * Тип для пропсов компонента NoteCard
   */
  export interface NoteCardProps {
    note: Note;
    onDelete: (id: number) => void;
  }
  
  /**
   * Тип для пропсов компонента NotesList
   */
  export interface NotesListProps {
    notes: Note[];
    onDelete: (id: number) => void;
    loading?: boolean;
  }
  
  /**
   * Тип для пропсов компонента NotesForm
   */
  export interface NotesFormProps {
    onAdd: (content: string) => void;
    loading?: boolean;
  }