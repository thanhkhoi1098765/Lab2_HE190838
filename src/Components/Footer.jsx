import Container from 'react-bootstrap/Container';

function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 py-4">
      <Container className="text-center">
        <h5 className="fw-bold text-uppercase mb-2">SHOP FASHION</h5>
        <p className="text-muted small mb-1">
          Your style, your choice. Quality and convenience guaranteed.
        </p>
        <hr className="bg-secondary my-3" />
        <p className="text-muted small mb-0">
          © {new Date().getFullYear()} Shop Fashion. All Rights Reserved. Lab 2 - HE190838
        </p>
      </Container>
    </footer>
  );
}

export default Footer;