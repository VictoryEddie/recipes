import React from "react";

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="spinner"></div>
      <p style={{ color: "var(--primary-color)", fontWeight: "bold" }}>
        Loading our best recipes...
      </p>
    </div>
  );
};

export default Loader;
