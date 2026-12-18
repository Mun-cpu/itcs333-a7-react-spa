export default function ItemList({ items, selectedId, onSelect }) {
  if (items.length === 0) {
    return <p>No items found.</p>;
  }

  return (
    <ul>
      {items.map((item) => {
        const isSelected = item.id === selectedId;
        return (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => onSelect(item)}
              aria-pressed={isSelected}
            >
              {item.name}
              {item.price !== undefined ? ` — $${Number(item.price).toFixed(2)}` : ''}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
