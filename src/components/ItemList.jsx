export default function ItemList({ items, selectedId, onSelect }) {
  if (!items.length) {
    return <p>No items found.</p>;
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          <button
            type="button"
            onClick={() => onSelect(item)}
            aria-pressed={item.id === selectedId}
          >
            {item.name}
          </button>
        </li>
      ))}
    </ul>
  );
}
