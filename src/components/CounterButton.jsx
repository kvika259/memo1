import { memo } from "react";

const CounterButton = ({ onClick }) => {
  console.log("rerender CounterButton");
  return (
    <>
      <button onClick={onClick}>+1</button>
    </>
  );
};

export default memo(CounterButton);
