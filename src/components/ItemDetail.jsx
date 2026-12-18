export default function ItemDetail({ item, onBack }) {
  if (!item) {
    return <p>Select an item to view details.</p>;
  }

  return (
    <section aria-label="Item details">
      <h2>{item.title ?? item.name}</h2>
      {item.description && <p>{item.description}</p>}
      <button type="button" onClick={onBack}>
        Back to list
      </button>
    </section>
  );
}
