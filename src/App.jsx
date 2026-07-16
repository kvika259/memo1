import { useState } from "react";
import "./App.css";
import SearchInput from "./components/SearchInput";
import ItemList from "./components/ItemList";
import CounterButton from "./components/CounterButton";
import { useCallback } from "react";
import { useMemo } from "react";

function App() {
  console.log("rerender App");

  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  const onChange = useCallback(e => {
    // для хранения ссылок на функции
    setText(e.target.value);
  }, []);
  const onClick = useCallback(() => {
    setCount(count => count + 1);
  }, []);

  const list = useMemo(
    // для хранения значений, ссылок на объекты
    () => ["Беларусь", "Китай", "Испания", "Италия", "Ирландия"],
    [],
  );
  return (
    <>
      <SearchInput text={text} onChange={onChange} />
      <ItemList list={list} text={text} />

      <p>Текущий счетчик: {count}</p>
      <CounterButton onClick={onClick} />
    </>
  );
}

export default App;
