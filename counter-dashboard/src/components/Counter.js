import React from "react";
//onCountChange from parents ,these are props
function Counter({ index, count, onCountChange, timestamp }) {
  // increase
  const handleIncrement = () => {
    onCountChange(index, count + 1);
  };

  // decrease
  const handleDecrement = () => {
    onCountChange(index, count - 1);
  };

  return (
    <div
      style={{
        margin: "10px",
        padding: "10px",
        border: "1px solid gray",
        borderRadius: "8px",
        width: "200px",
        textAlign: "center",
      }}
    >
      {/*{}<--js show counter */}
      <h3>Counter {index + 1}</h3>
      <p>Count: {count}</p>
      <p style={{ fontSize: "12px", color: "gray" }}>Last updated: {timestamp}</p>
      <button onClick={handleIncrement}>+</button>
      <button onClick={handleDecrement} style={{ marginLeft: "10px" }}>
        -
      </button>
    </div>
  );
}

export default Counter;
