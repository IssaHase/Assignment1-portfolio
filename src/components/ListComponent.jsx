import RowComponent from "./rowComponent.jsx";

// Renders a vertical list of card rows
export default function ListComponent({ items = [] }) {
  return (
    <div className="list">
      {items.map((item, idx) => (
        <RowComponent key={idx} item={item} />
      ))}
    </div>
  );
}
