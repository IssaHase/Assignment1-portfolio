// Single card row used by Projects/Services lists
export default function RowComponent({ item }) {
  return (
    <div className="row">
      <img src={item.imagePath} alt={item.title} />
      <div className="row-text">
        <h3>{item.title}</h3>
        <p>{item.text}</p>
      </div>
    </div>
  );
}
