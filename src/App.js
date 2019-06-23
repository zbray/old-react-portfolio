import React from "react";
import "./App.css";
import Navbar from "./Components/Navbar";
import Wrapper  from "./Components/Wrapper";

function App() {
  return (
    <div className="App">
      <Navbar />
      <header className="App-header">
        <Wrapper />
      </header>
    </div>
  ); 
}

export default App;
