export default function ItemDetail({ item, onClear }) {
  if (!item) {
    return <p>Select an item to view details.</p>;
  }

  return (
    <section aria-label="Item details">
      <h2>Item Details</h2>
      <p><strong>ID:</strong> {item.id}</p>
      <p><strong>Name:</strong> {item.name}</p>
      {item.price !== undefined && (
        <p><strong>Price:</strong> ${Number(item.price).toFixed(2)}</p>
      )}
      {item.stock !== undefined && (
        <p><strong>Stock:</strong> {item.stock}</p>
      )}
      <button type="button" onClick={onClear}>
        Close details
      </button>
    </section>
  );
}
