export default function ItemDetail({ item, onClose }) {
  if (!item) {
    return <p>Select an item to view its details.</p>;
  }

  const formattedPrice =
    typeof item.price === 'number' ? `$${item.price.toFixed(2)}` : item.price;

  return (
    <section aria-label="Item details">
      <h2>{item.name}</h2>
      {formattedPrice !== undefined && <p>Price: {formattedPrice}</p>}
      {item.description && <p>{item.description}</p>}
      <button type="button" onClick={onClose}>
        Back to list
      </button>
    </section>
  );
}
