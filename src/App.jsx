import { useEffect, useState } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import ItemForm from './components/ItemForm';

function normalizeListPayload(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

export default function App() {
  const [items, setItems] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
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
        if (!res.ok) throw new Error(`Failed to load items (${res.status})`);
        const data = await res.json();
        if (active) setItems(normalizeListPayload(data));
      } catch (err) {
        if (active) setError(err.message || 'Unable to load items');
      } finally {
        if (active) setLoading(false);
      }
    }

    loadItems();
    return () => {
      active = false;
    };
  }, []);

  async function handleSelect(id) {
    setSelectedId(id);
    setError('');
    try {
      const res = await fetch(`/api/items/${id}`);
      if (res.ok) {
        const detail = await res.json();
        setSelectedItem(detail?.data ?? detail);
        return;
      }
    } catch {
      // Fallback to cached item if detail route is not mocked
    }
    const fallback = items.find((item) => item.id === id) ?? null;
    setSelectedItem(fallback);
  }

  async function handleCreate(newEntry) {
    const res = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newEntry),
    });
    if (!res.ok) {
      throw new Error(`Failed to create item (${res.status})`);
    }
    const created = await res.json();
    const record = created?.data ?? created ?? { id: Date.now(), ...newEntry };
    setItems((prev) => [...prev, record]);
  }

  return (
    <main>
      <h1>ITCS333 A7</h1>
      <ItemForm onCreate={handleCreate} />

      {loading && <p role="status">Loading...</p>}
      {error && <p role="alert">{error}</p>}

      {!loading && !error && (
        <div>
          <ItemList
            items={items}
            selectedId={selectedId}
            onSelect={handleSelect}
          />
          <ItemDetail item={selectedItem} onBack={() => setSelectedItem(null)} />
        </div>
      )}
    </main>
  );
}
