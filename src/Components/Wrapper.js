import React from "react";
import AboutMe from "../Components/AboutMe";
import Contact from "../Components/Contact"
// import Projects from "../Components/Projects"

class Wrapper extends React.Component{
  render(){
    return (
      <header className="App-header">

        <AboutMe />
        {/* <Contact /> */}
        {/* <Projects /> */}
      </header>
    )
  }
}

export default Wrapper;

