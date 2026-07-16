import { memo } from "react";

const ItemList = ({ list, text }) => {
  console.log("rerender ItemList");
  return (
    <>
      {list.length == 0 ? (
        <p>Нет данных</p>
      ) : (
        <ol>
          {list
            .filter(i => i.toLowerCase().includes(text.toLowerCase()))
            .map((i, id) => (
              <li key={id}>{i}</li>
            ))}
        </ol>
      )}
    </>
  );
};

export default memo(ItemList);
