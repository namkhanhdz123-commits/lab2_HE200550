import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { FaTicketAlt } from "react-icons/fa";

function Header() {
  return (
    <Navbar expand="lg" variant="dark" className="site-navbar sticky-top">
      <Container>
        <Navbar.Brand href="#home" className="brand">
          <FaTicketAlt className="me-2" />
          CINEMA TICKET
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" />

        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#movies">Movies</Nav.Link>
            <Nav.Link href="#now-showing">Now Showing</Nav.Link>
            <Nav.Link href="#coming-soon">Coming Soon</Nav.Link>
            <Nav.Link href="#my-tickets">My Tickets</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
