import React from 'react';
import { Link } from 'react-router-dom';
import { Entry } from '../types';

interface NoteCardProps {
  note: Entry;
  onDelete?: (id: string) => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onDelete }) => {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col justify-between">
      <div>
        <h2 className="text-lg font-bold">{note.title}</h2>
        <p className="text-gray-600 mt-1">{note.synopsis}</p>
      </div>
      <div className="mt-3 flex gap-2">
        <Link
          to={`/note/${note.id}`}
          className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Read More
        </Link>
        <Link
          to={`/note/edit/${note.id}`}
          className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
        >
          Edit
        </Link>
        {onDelete && (
          <button
            onClick={() => onDelete(note.id)}
            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default NoteCard;
