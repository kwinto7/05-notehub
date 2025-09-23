// import { useMemo, useState } from "react";
// import { useDebounce } from "use-debounce";
// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// import { fetchNotes, createNote, deleteNote } from "../../services/noteService";
// import type { CreateNoteDto } from "../../types/note";

// import { SearchBox } from "../SearchBox/SearchBox";
// import { Pagination } from "../Pagination/Pagination";
// import { NoteList } from "../NoteList/NoteList";
// import { Modal } from "../Modal/Modal";
// import { NoteForm } from "../NoteForm/NoteForm";
// import { Loader } from "../Loader/Loader";
// import { ErrorBox } from "../ErrorBox/ErrorBox";

// import css from "./App.module.css";

// const PER_PAGE = 12;

// export default function App() {
//   const [page, setPage] = useState(1);
//   const [search, setSearch] = useState("");
//   const [debouncedSearch] = useDebounce(search, 400);
//   const [isOpen, setIsOpen] = useState(false);

//   const queryClient = useQueryClient();

//   const queryKey = useMemo(
//     () => ["notes", { page, perPage: PER_PAGE, search: debouncedSearch }],
//     [page, debouncedSearch]
//   );

//   const { data, isLoading, isError, error } = useQuery({
//     queryKey,
//     queryFn: () => fetchNotes({ page, perPage: PER_PAGE, search: debouncedSearch }),
//     placeholderData: (prev) => prev,
//   });

//   const createMut = useMutation({
//     mutationFn: (dto: CreateNoteDto) => createNote(dto),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["notes"] });
//       setIsOpen(false);
//     },
//   });

//   const deleteMut = useMutation({
//     mutationFn: (id: string) => deleteNote(id),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["notes"] });
//     },
//   });

//   const onSubmitNote = (dto: CreateNoteDto) => createMut.mutate(dto);
//   const onDelete = (id: string) => deleteMut.mutate(id);

//   return (
//     <div className={css.app}>
//       <header className={css.toolbar}>
//         <SearchBox
//           value={search}
//           onChange={(v) => {
//             setSearch(v);
//             setPage(1);
//           }}
//         />

//         {data?.totalPages && data.totalPages > 1 && (
//           <Pagination
//             pageCount={data.totalPages}
//             forcePage={page - 1}
//             onPageChange={(p) => setPage(p + 1)}
//           />
//         )}

//         <button className={css.button} onClick={() => setIsOpen(true)}>
//           Create note +
//         </button>
//       </header>

//       {isLoading && <Loader />}
//       {isError && <ErrorBox message={(error as Error).message} />}

//       {!!data?.notes?.length && (
//         <NoteList
//           notes={data.notes}
//         />
//       )}

//       {isOpen && (
//         <Modal onClose={() => setIsOpen(false)}>
//           <NoteForm
//             onCancel={() => setIsOpen(false)}
//           />
//         </Modal>
//       )}
//     </div>
//   );
// }

// src/components/App/App.tsx
import { useMemo, useState } from 'react';
import { useDebounce } from 'use-debounce';
import { useQuery } from '@tanstack/react-query';
import { fetchNotes } from '../../services/noteService';

import SearchBox from '../SearchBox/SearchBox';
import Pagination from '../Pagination/Pagination';
import NoteList from '../NoteList/NoteList';
import Modal from '../Modal/Modal';
import NoteForm from '../NoteForm/NoteForm';
import Loader from '../Loader/Loader';
import ErrorBox from '../ErrorBox/ErrorBox';

import css from './App.module.css';

const PER_PAGE = 12;

export default function App() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [debouncedSearch] = useDebounce(search, 400);
  const [isOpen, setIsOpen] = useState(false);

  const queryKey = useMemo(
    () => ['notes', { page, perPage: PER_PAGE, search: debouncedSearch }] as const,
    [page, debouncedSearch],
  );

  const { data, isLoading, isError, error } = useQuery({
    queryKey,
    queryFn: () => fetchNotes({ page, perPage: PER_PAGE, search: debouncedSearch }),
    // v5 аналог keepPreviousData
    placeholderData: (prev) => prev,
  });

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox
          value={search}
          onChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
        />

        {data?.totalPages && data.totalPages > 1 && (
          <Pagination
            pageCount={data.totalPages}
            forcePage={page - 1}
            onPageChange={(zeroBased) => setPage(zeroBased + 1)}
          />
        )}

        <button className={css.button} onClick={() => setIsOpen(true)}>
          Create note +
        </button>
      </header>

      {isLoading && <Loader />}
      {isError && <ErrorBox message={(error as Error).message} />}

      {!!data?.notes?.length && <NoteList notes={data.notes} />}

      {isOpen && (
        <Modal onClose={() => setIsOpen(false)}>
          <NoteForm onCancel={() => setIsOpen(false)} />
        </Modal>
      )}
    </div>
  );
}


