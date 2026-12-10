import { Container, Nav, Navbar } from 'react-bootstrap';
import { Link } from 'react-router';

const NavBar = () => {
  return (
    <Navbar bg="dark"
    data-bs-theme="dark">
      <Container>
        <Navbar.Brand href="#home">Movie App</Navbar.Brand>
        <Nav>
          <Nav.Link className="me-auto">
            <Nav.Link as={Link} to={"/"}> Home </Nav.Link>
            <Nav.Link as={Link} to={"/about"}>  About </Nav.Link>
            <Nav.Link as={Link} to={"/contact"}>  Contact </Nav.Link>
            <Nav.Link as={Link} to={"/error"}>  Error </Nav.Link>
          </Nav.Link>
        </Nav>
      </Container>
            
    </Navbar>
  );
}

export default NavBar