export default function ItemDetail({ item, onClose }) {
  if (!item) {
    return <p>Select an item to view its details.</p>;
  }

  return (
    <section aria-label="Item details">
      <h2>{item.name}</h2>
      <p>ID: {item.id}</p>
      {item.description && <p>{item.description}</p>}
      <button type="button" onClick={onClose}>
        Back to list
      </button>
    </section>
  );
}
