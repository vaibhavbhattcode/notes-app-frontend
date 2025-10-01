import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import NoteForm from '../components/NoteForm';
import NoteItem from '../components/NoteItem';

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const hasChecked = useRef(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      if (!hasChecked.current) {
        alert('Please login first');
        hasChecked.current = true;
      }
      navigate('/login');
    } else {
      setUser(JSON.parse(localStorage.getItem('user')));
      fetchNotes();
    }
  }, []);

  const fetchNotes = async () => {
    const token = localStorage.getItem('token');
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/notes`, {
        headers: { 'x-auth-token': token },
      });
      setNotes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addNote = async (note) => {
    const token = localStorage.getItem('token');
    setError('');
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/notes`, note, {
        headers: { 'x-auth-token': token },
      });
      setNotes([res.data, ...notes]);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add note');
      console.error(err);
    }
  };

  const updateNote = async (id, updatedNote) => {
    const token = localStorage.getItem('token');
    setError('');
    try {
      const res = await axios.put(`${import.meta.env.VITE_API_URL}/notes/${id}`, updatedNote, {
        headers: { 'x-auth-token': token },
      });
      setNotes(notes.map(note => note._id === id ? res.data : note));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update note');
      console.error(err);
    }
  };

  const deleteNote = async (id) => {
    const token = localStorage.getItem('token');
    setError('');
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/notes/${id}`, {
        headers: { 'x-auth-token': token },
      });
      setNotes(notes.filter(note => note._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete note');
      console.error(err);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">Welcome, {user?.username}!</h1>
        <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded">
          Logout
        </button>
      </div>
      <NoteForm addNote={addNote} />
      {error && <p className="text-red-500 mt-4">{error}</p>}
      <div className="mt-8">
        {notes.map(note => (
          <NoteItem key={note._id} note={note} updateNote={updateNote} deleteNote={deleteNote} />
        ))}
      </div>
    </div>
  );
};

export default Notes;
