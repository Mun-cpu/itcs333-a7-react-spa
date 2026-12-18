import { useCallback, useEffect, useState } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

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
      const list = Array.isArray(data) ? data : data.items ?? [];
      setItems(list);
      setSelectedItem((prev) =>
        prev ? list.find((entry) => entry.id === prev.id) ?? null : null
      );
    } catch (err) {
      setError(err.message || 'Error loading items.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  return (
    <div>
      <h1>Items</h1>

      <AddItemForm onCreated={fetchItems} />

      {loading && <p role="status">Loading...</p>}
      {!loading && error && <p role="alert">{error}</p>}

      {!loading && !error && (
        <>
          <ItemList
            items={items}
            selectedId={selectedItem?.id ?? null}
            onSelect={setSelectedItem}
          />
          <ItemDetail
            item={selectedItem}
            onClose={() => setSelectedItem(null)}
          />
        </>
      )}
    </div>
  );
}
