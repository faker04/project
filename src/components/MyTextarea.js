import React from "react";

const MyTextarea = React.forwardRef(({ className = "", ...rest }, ref) => {
  return <textarea ref={ref} className={className} {...rest} />;
});

export default MyTextarea;

