import { useState } from 'react';

export default function AddItemForm({ onCreated }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('0');
  const [validationError, setValidationError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setValidationError('');
    setSubmitError('');

    const trimmedName = name.trim();
    if (!trimmedName) {
      setValidationError('Name is required.');
      return;
    }

    const payload = {
      name: trimmedName,
      price: price === '' ? 0 : Number(price),
      stock: stock === '' ? 0 : Number(stock),
    };

    setSubmitting(true);
    try {
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Request failed (${res.status})`);
      }

      const created = await res.json();
      setName('');
      setPrice('');
      setStock('0');
      if (onCreated) {
        await onCreated(created);
      }
    } catch (err) {
      setSubmitError(err.message || 'Failed to add item.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Add Item</h2>

      <label>
        Name
        <input
          type="text"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={submitting}
        />
      </label>

      <label>
        Price
        <input
          type="number"
          name="price"
          step="0.01"
          min="0"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          disabled={submitting}
        />
      </label>

      <label>
        Stock
        <input
          type="number"
          name="stock"
          min="0"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          disabled={submitting}
        />
      </label>

      {validationError && <p role="alert">{validationError}</p>}
      {submitError && <p role="alert">{submitError}</p>}

      <button type="submit" disabled={submitting}>
        {submitting ? 'Saving...' : 'Add Item'}
      </button>
    </form>
  );
}
