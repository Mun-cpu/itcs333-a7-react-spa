export default function ItemDetail({ item, onClose }) {
  if (!item) return null;

  return (
    <section aria-label="Item details">
      <h2>{item.name}</h2>
      {item.price !== undefined && item.price !== null && (
        <p>Price: ${Number(item.price).toFixed(2)}</p>
      )}
      <button type="button" onClick={onClose}>
        Back to list
      </button>
    </section>
  );
}
