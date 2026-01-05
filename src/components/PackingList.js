function PackingList({ items, onDeleteItem, onUpdateItem }) { 
  function Item(id, description, quantity, packed) {
    return (
      <li>
        <input
          type="checkbox"
          checked={packed}
          onChange={() => onUpdateItem(id)}
        />
        <div style={{ textDecoration: packed ? "line-through" : "" }}>
          {description} ({quantity}x)
        </div>
        <button onClick={() => onDeleteItem(id)}>❌</button>
      </li>
      
    );
  }

  return (
    <div className="list">
      <ul style={{overflow: "hidden"}}>
        {items.map((item) =>
          Item(item.id, item.description, item.quantity, item.packed)
        )}
      </ul>
    </div>
  );
}

export default PackingList;
