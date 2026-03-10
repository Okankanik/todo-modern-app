import React from "react";

const AppButton = ({ children, type = "button", onClick }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className="btn w-100 text-white"
      style={{
        background: "linear-gradient(to right, #8e2de2, #4a00e0)",
        zIndex: 1030,
      }}
    >
      {children}
    </button>
  );
};

export default AppButton;