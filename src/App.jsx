// ITCS333 A7 starter — root component.
// Build your app here (or split into components in src/components/).
// The API base is /api/items (mocked in tests and in dev via src/mocks).

import { useState, useEffect } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddForm from './components/AddForm';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);

  async function loadItems() {
    try {
      const response = await fetch('/api/items');
      if (!response.ok) {
        throw new Error('Request failed');
      }
      const data = await response.json();
      setItems(data);
      setError('');
    } catch (err) {
      setError('Error: could not load items.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(function () {
    loadItems();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  if (selected) {
    return <ItemDetail item={selected} onBack={function () { setSelected(null); }} />;
  }

  return (
    <main>
      <h1>Items</h1>
      <AddForm onAdded={loadItems} />
      <ItemList items={items} onSelect={setSelected} />
    </main>
  );
}
