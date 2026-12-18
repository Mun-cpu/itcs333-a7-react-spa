export default function ItemList({ items, selectedId, onSelect }) {
  if (!items.length) {
    return <p>No items available.</p>;
  }

  return (
    <section aria-label="Items">
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              aria-pressed={item.id === selectedId}
              onClick={() => onSelect(item.id)}
            >
              {item.title ?? item.name ?? `Item ${item.id}`}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
