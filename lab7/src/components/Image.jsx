import React from "react";

function Image(props) {
  return (
    <img
      src={props.src}
      alt={props.alt}
      style={{ width: props.width + "px" }}
    />
  );
}

export default Image;
