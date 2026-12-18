import { useCallback, useEffect, useState } from 'react';
import AddItemForm from './components/AddItemForm';
import ItemDetail from './components/ItemDetail';
import ItemList from './components/ItemList';

export default function App() {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/items');
      if (!res.ok) {
        throw new Error(`Failed to load items (${res.status})`);
      }
      const data = await res.json();
      const list = Array.isArray(data) ? data : data.data ?? [];
      setItems(list);
    } catch (err) {
      setError(err.message || 'Error loading items.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  async function handleCreated(created) {
    await fetchItems();
    if (created && created.id !== undefined) {
      setSelectedItem(created);
    }
  }

  return (
    <div>
      <h1>Items</h1>

      <AddItemForm onCreated={handleCreated} />

      {loading && <p role="status">Loading...</p>}
      {!loading && error && <p role="alert">{error}</p>}

      {!loading && !error && (
        <ItemList
          items={items}
          selectedId={selectedItem?.id ?? null}
          onSelect={(item) => setSelectedItem(item)}
        />
      )}

      <ItemDetail
        item={selectedItem}
        onClear={() => setSelectedItem(null)}
      />
    </div>
  );
}
