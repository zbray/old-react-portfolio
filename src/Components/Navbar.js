import React from "react";
import { Navbar, Col, Nav } from "react-bootstrap"

class NavBar extends React.Component{
  render(){
    return (
      <Navbar bg="dark" variant="dark">
        <Navbar.Brand>Zach Bray</Navbar.Brand>
        <Col>
        <Nav className="mr-auto">
          <Nav.Link href="#about">About</Nav.Link>
          <Nav.Link href="#projects">Projects</Nav.Link>
          <Nav.Link href="#contact">Contact</Nav.Link>
        </Nav>
        </Col>
      </Navbar>
    )
  }
}

export default NavBar;