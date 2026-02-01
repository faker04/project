import React from "react";

const MySelect = ({
  value,
  onChange,
  optionList = [],
  className = "",
  ...rest
}) => {
  return (
    <select
      className={className}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      {...rest}
    >
      {optionList.map((it, idx) => (
        <option key={idx} value={it.value}>
          {it.name}
        </option>
      ))}
    </select>
  );
};

export default MySelect;
