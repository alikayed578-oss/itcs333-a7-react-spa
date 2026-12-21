import { useState } from 'react';

export default function AddForm({ onAdded }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    if (name.trim() === '') {
      setMessage('Name is required.');
      return;
    }

    try {
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim() })
      });
      if (!response.ok) {
        throw new Error('Request failed');
      }
      setName('');
      setMessage('');
      await onAdded();
    } catch (err) {
      setMessage('Could not add the item.');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name</label>
      <input
        id="name"
        value={name}
        onChange={function (event) { setName(event.target.value); }}
      />
      <button type="submit">Add</button>
      {message && <p role="alert">{message}</p>}
    </form>
  );
}