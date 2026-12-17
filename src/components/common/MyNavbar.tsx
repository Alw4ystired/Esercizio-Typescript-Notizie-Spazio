import { Container, Nav, Navbar } from 'react-bootstrap'
import { Link, NavLink } from 'react-router'

const MyNavbar = () => (
  <Navbar expand="md" bg="dark" data-bs-theme="dark">
    <Container>
      <Navbar.Brand as={Link} to="/">
        Spaceflight News
      </Navbar.Brand>
      <Navbar.Toggle aria-controls="main-navbar" />
      <Navbar.Collapse id="main-navbar">
        <Nav className="ms-auto">
          <Nav.Link as={NavLink} to="/" end>
            Notizie
          </Nav.Link>
          <Nav.Link as={NavLink} to="/saved">
            Salvate
          </Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
)

export default MyNavbar