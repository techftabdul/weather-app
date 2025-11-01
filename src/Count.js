import React from "react";
import "./App.css";

function Count() {
  const [count, setCount] = React.useState(0);

  const onChange = () => {
    setCount(count + 1);
  };

  const onClear = () => {
    setCount(0);
  };

  return (
    <div className="count">
      <h1>Count: {count}</h1>
      <button onClick={onChange}>Increment</button>
      <button onClick={onClear}>Clear</button>
    </div>
  );
}

export default Count;
