import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Badge from 'react-bootstrap/Badge';
import { FaShoppingCart } from 'react-icons/fa'; 

function Header({ cartCount, setCartCount }) {
  // Hàm xử lý tăng số lượng khi click trực tiếp vào nút Cart trên thanh điều hướng
  const handleCartClick = (e) => {
    e.preventDefault(); // Ngăn trình duyệt reload lại trang
    setCartCount(prevCount => prevCount + 1);
  };

  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home">SHOP FASHION logo</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            
            <NavDropdown title="Products" id="basic-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Men</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">Women</NavDropdown.Item>
            </NavDropdown>
            
            <Nav.Link href="#home">Contact</Nav.Link>
            
            {/* Phần Giỏ hàng: Có icon phía trước và tự động cập nhật số lượng */}
            <Nav.Link href="#cart" onClick={handleCartClick} className="d-flex align-items-center">
              <FaShoppingCart className="me-1" /> 
              Cart 
              <Badge bg="danger" className="ms-1 rounded-circle">
                {cartCount}
              </Badge>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;