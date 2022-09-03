import React from "react";
const FormControl = (props) => {
  const { Input, Label } = props;
  const { child, properties } = Label;

  return (
    <div className={props.className}>
      <label {...properties}>{child.label}</label>
      <input {...Input} />
    </div>
  );
};

export default React.memo(FormControl);
