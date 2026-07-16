import { memo } from "react";

const SearchInput = ({ text, onChange }) => {
  console.log("rerender SearchInput");

  return (
    <>
      <input value={text} onChange={e => onChange(e)} />
    </>
  );
};

export default memo(SearchInput);
