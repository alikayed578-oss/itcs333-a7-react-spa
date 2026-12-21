export default function ItemDetail({ item, onBack }) {
  return (
    <section>
      <h2>{item.name}</h2>
      <p>ID: {item.id}</p>
      {item.description && <p>{item.description}</p>}
      <button type="button" onClick={onBack}>Back</button>
    </section>
  );
}