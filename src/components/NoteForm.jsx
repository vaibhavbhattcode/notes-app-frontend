import { useState } from 'react';

const NoteForm = ({ addNote }) => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
  });

  const { title, content } = formData;

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) return;
    addNote(formData);
    setFormData({ title: '', content: '' });
  };

  return (
    <form onSubmit={onSubmit} className="bg-white p-4 rounded shadow-md">
      <div className="mb-4">
        <input
          type="text"
          name="title"
          value={title}
          onChange={onChange}
          placeholder="Title"
          className="w-full px-3 py-2 border rounded"
          required
        />
      </div>
      <div className="mb-4">
        <textarea
          name="content"
          value={content}
          onChange={onChange}
          placeholder="Content"
          className="w-full px-3 py-2 border rounded"
          rows="4"
          required
        />
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Add Note
      </button>
    </form>
  );
};

export default NoteForm;
