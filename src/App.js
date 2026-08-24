import React from "react";

function App() {
  const handleDivClick = () => {
    console.log("Div clicked");
  };

  const handleButtonClick = (event) => {
    event.stopPropagation();
    console.log("Button clicked");
  };

  return (
    <div onClick={handleDivClick}>
      <button onClick={handleButtonClick}>
        Button
      </button>
    </div>
  );
}

export default App;