import { useState } from 'react';

const NoteItem = ({ note, updateNote, deleteNote }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    title: note.title,
    content: note.content,
  });

  const { title, content } = formData;

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSave = () => {
    updateNote(note._id, formData);
    setIsEditing(false);
  };

  return (
    <div className="bg-white p-4 rounded shadow-md mb-4">
      {isEditing ? (
        <>
          <input
            type="text"
            name="title"
            value={title}
            onChange={onChange}
            className="w-full px-3 py-2 border rounded mb-2"
          />
          <textarea
            name="content"
            value={content}
            onChange={onChange}
            className="w-full px-3 py-2 border rounded mb-2"
            rows="4"
          />
          <div className="flex justify-end space-x-2">
            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-300 px-4 py-2 rounded"
            >
              Cancel
            </button>
            <button onClick={onSave} className="bg-green-500 text-white px-4 py-2 rounded">
              Save
            </button>
          </div>
        </>
      ) : (
        <>
          <h3 className="text-xl font-bold mb-2">{note.title}</h3>
          <p className="mb-4 whitespace-pre-wrap">{note.content}</p>
          <div className="flex justify-end space-x-2">
            <button
              onClick={() => setIsEditing(true)}
              className="bg-yellow-500 text-white px-4 py-2 rounded"
            >
              Edit
            </button>
            <button
              onClick={() => deleteNote(note._id)}
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default NoteItem;
