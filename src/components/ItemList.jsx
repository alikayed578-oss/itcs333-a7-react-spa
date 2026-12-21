export default function ItemList({ items, onSelect }) {
  return (
    <ul>
      {items.map(function (item) {
        return (
          <li key={item.id}>
            <button type="button" onClick={function () { onSelect(item); }}>
              {item.name}
            </button>
          </li>
        );
      })}
    </ul>
  );
}