// import type { Note } from "../../types/note";
// import css from "./NoteList.module.css";

// interface Props {
//   notes: Note[];
//   onDelete: (id: string) => void;
//   deletingId?: string;
// }

// export function NoteList({ notes, onDelete, deletingId }: Props) {
//   return (
//     <ul className={css.list}>
//       {notes.map((n) => (
//         <li key={n.id} className={css.listItem}>
//           <h2 className={css.title}>{n.title}</h2>
//           <p className={css.content}>{n.content}</p>
//           <div className={css.footer}>
//             <span className={css.tag}>{n.tag}</span>
//             <button
//               className={css.button}
//               onClick={() => onDelete(n.id)}
//               disabled={deletingId === n.id}
//             >
//               {deletingId === n.id ? "Deleting..." : "Delete"}
//             </button>
//           </div>
//         </li>
//       ))}
//     </ul>
//   );
// }

import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { Note } from '../../types/note';
import { deleteNote } from '../../services/noteService';
import css from './NoteList.module.css';

export interface NoteListProps {
  notes: Note[];
}

export function NoteList({ notes }: NoteListProps) {
  const queryClient = useQueryClient();

  // Мутація видалення нотатки з інвалідацією списку
  const deleteMut = useMutation<Note, Error, string>({
    mutationFn: (id) => deleteNote(id),
    onSuccess: () => {
      // оновити всі варіанти запитів по нотатках (пошук/сторінки)
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const handleDeleteClick = (id: string) => (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!deleteMut.isPending) {
      deleteMut.mutate(id);
    }
  };

  // id, що зараз видаляється (для кнопки "Deleting...")
  const deletingId = typeof deleteMut.variables === 'string' ? deleteMut.variables : undefined;

  return (
    <ul className={css.list}>
      {notes.map((n) => (
        <li key={n.id} className={css.listItem}>
          <h2 className={css.title}>{n.title}</h2>
          <p className={css.content}>{n.content}</p>
          <div className={css.footer}>
            <span className={css.tag}>{n.tag}</span>
            <button
              className={css.button}
              onClick={handleDeleteClick(n.id)}
              disabled={deletingId === n.id && deleteMut.isPending}
            >
              {deletingId === n.id && deleteMut.isPending ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default NoteList;
