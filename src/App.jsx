import { useEffect, useState } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

export default function App() {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadItems() {
      setLoading(true);
      setError('');

      try {
        const res = await fetch('/api/items');
        if (!res.ok) {
          throw new Error(`Failed to load items (${res.status})`);
        }
        const data = await res.json();
        if (!active) return;
        setItems(Array.isArray(data) ? data : data.items ?? []);
      } catch (err) {
        if (!active) return;
        setError(err.message || 'Failed to load items.');
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadItems();
    return () => {
      active = false;
    };
  }, []);

  function handleCreated(created) {
    if (!created) return;
    setItems((prev) => {
      if (prev.some((item) => item.id === created.id)) {
        return prev.map((item) => (item.id === created.id ? created : item));
      }
      return [...prev, created];
    });
  }

  return (
    <div>
      <h1>Items</h1>

      <AddItemForm onCreated={handleCreated} />

      {loading && <p role="status">Loading items...</p>}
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
