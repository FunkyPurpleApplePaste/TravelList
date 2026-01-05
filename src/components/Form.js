import { useState } from "react";

function Form({ onAddItem }) {
  const [description, newDescription] = useState("");
  const [quantity, newQuantity] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();
    if (!description) return;

    const newItem = {
      id: Date.now(),
      description,
      quantity,
      packed: false,
    };

    onAddItem(newItem);
    newDescription("");
    newQuantity(1);
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need to pack?</h3>
      <input
        type="number"
        min="1"
        value={quantity}
        onChange={(e) => newQuantity(Number(e.target.value))}
        style={{ width: "110px" }}
      />
      <input
        type="text"
        placeholder="Item..."
        value={description}
        onChange={(e) => newDescription(e.target.value)}
      />
      <button>Add</button>
    </form>
  );
}

export default Form;
