import { useState } from 'react';

export default function AddItemForm({ onCreated }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmedName = name.trim();

    if (!trimmedName) {
      setError('Name is required.');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      const payload = { name: trimmedName };
      if (price !== '') {
        payload.price = Number(price);
      }

      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`Failed to add item (${res.status})`);
      }

      const created = await res.json();
      setName('');
      setPrice('');
      onCreated(created);
    } catch (err) {
      setError(err.message || 'Failed to add item.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Add Item</h2>
      <div>
        <label htmlFor="item-name">Name</label>
        <input
          id="item-name"
          name="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={submitting}
        />
      </div>
      <div>
        <label htmlFor="item-price">Unit Cost</label>
        <input
          id="item-price"
          name="price"
          type="number"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          disabled={submitting}
        />
      </div>
      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add Item'}
      </button>
    </form>
  );
}
