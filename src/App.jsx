import { useCallback, useEffect, useState } from 'react';
import AddItemForm from './components/AddItemForm';
import ItemDetail from './components/ItemDetail';
import ItemList from './components/ItemList';

function unwrapList(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

function unwrapItem(payload) {
  if (!payload || typeof payload !== 'object') return null;
  if (payload.item && typeof payload.item === 'object') return payload.item;
  if (payload.data && typeof payload.data === 'object' && !Array.isArray(payload.data)) {
    return payload.data;
  }
  return payload;
}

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
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || `Failed to load items (${res.status})`);
      }
      const data = await res.json();
      setItems(unwrapList(data));
    } catch (err) {
      setError(err?.message || 'Error loading items.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  function handleSelectItem(item) {
    setSelectedItem(item);
  }

  function handleCreated(createdPayload, submittedPayload) {
    const created = unwrapItem(createdPayload) || {};
    const newItem = {
      ...submittedPayload,
      ...created,
      id: created.id ?? submittedPayload?.id ?? Date.now(),
    };

    setItems((prev) => {
      const exists = prev.some((it) => it.id === newItem.id);
      return exists
        ? prev.map((it) => (it.id === newItem.id ? { ...it, ...newItem } : it))
        : [...prev, newItem];
    });
    setSelectedItem(newItem);
  }

  return (
    <div>
      <h1>Items</h1>

      <AddItemForm onCreated={handleCreated} />

      {loading && <p role="status">Loading items...</p>}
      {!loading && error && <p role="alert">{error}</p>}

      {!loading && !error && (
        <ItemList
          items={items}
          selectedId={selectedItem?.id ?? null}
          onSelect={handleSelectItem}
        />
      )}

      <ItemDetail
        item={selectedItem}
        onClear={() => setSelectedItem(null)}
      />
    </div>
  );
}
