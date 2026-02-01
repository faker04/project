import React from "react";

const MyInput = React.forwardRef(({ className = "", ...rest }, ref) => {
  return <input ref={ref} className={className} {...rest} />;
});

export default MyInput;

