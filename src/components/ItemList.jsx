export default function ItemList({ items, selectedId, onSelect }) {
  if (!items.length) {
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
            </button>
          </li>
        );
      })}
    </ul>
  );
}
