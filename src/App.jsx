import { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Carousel from 'react-bootstrap/Carousel';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import CartSummary from './components/CartSummary';
import Footer from './components/Footer';
import './App.css';

const sampleProducts = [
  { id: 1, name: "Premium Men's T-Shirt", price: 45, description: "100% organic cotton basic t-shirt for daily comfort.", image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500" },
  { id: 2, name: "Classic Denim Jacket", price: 85, description: "Vintage blue denim jacket with dynamic regular fit style.", image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500" },
  { id: 3, name: "Elegant Women Dress", price: 120, description: "Flowy summer dress perfect for parties and weekend outings.", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500" },
];

function App() {
  const [cartCount, setCartCount] = useState(0);

  const addToCart = () => {
    setCartCount(prevCount => prevCount + 1);
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* 1. Thanh điều hướng đầu trang */}
      <Header cartCount={cartCount} setCartCount={setCartCount} />

      {/* 2. Phần Banner Carousel */}
      <Carousel 
        controls={true} 
        indicators={true} 
        interval={3000} 
        pause="hover" 
        className="mb-5 shadow-sm"
      >
        {/* Slide 1 */}
        <Carousel.Item style={{ height: '450px' }}>
          <img
            className="d-block w-100 h-100"
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&h=450&fit=crop"
            alt="Fashion collection 2026"
            style={{ objectFit: 'cover' }}
          />
          <Carousel.Caption className="bg-dark bg-opacity-50 rounded p-3">
            <h3 className="fw-bold">Fashion collection 2026</h3>
            <p>Discover the latest fashion trends for 2026.</p>
          </Carousel.Caption>
        </Carousel.Item>

        {/* Slide 2 */}
        <Carousel.Item style={{ height: '450px' }}>
          <img
            className="d-block w-100 h-100"
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&h=450&fit=crop"
            alt="Summer Sale up to 50%"
            style={{ objectFit: 'cover' }}
          />
          <Carousel.Caption className="bg-dark bg-opacity-50 rounded p-3">
            <h3 className="fw-bold text-warning">Summer Sale up to 50%</h3>
            <p>Enjoy special discounts on selected products.</p>
          </Carousel.Caption>
        </Carousel.Item>

        {/* Slide 3 */}
        <Carousel.Item style={{ height: '450px' }}>
          <img
            className="d-block w-100 h-100"
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&h=450&fit=crop"
            alt="The New Arrivals"
            style={{ objectFit: 'cover' }}
          />
          <Carousel.Caption className="bg-dark bg-opacity-50 rounded p-3">
            <h3 className="fw-bold">The New Arrivals</h3>
            <p>Explore our newest clothing collection.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

      {/* 3. Phần nội dung chính (Danh sách sản phẩm & Giỏ hàng) */}
      <Container className="my-2 flex-grow-1">
        <Row>
          {/* Cột hiển thị danh sách sản phẩm */}
          <Col lg={8} md={12}>
            <h3 className="mb-4 fw-bold text-uppercase text-secondary">Our Products</h3>
            <Row>
              {sampleProducts.map(product => (
                <Col key={product.id} sm={6} md={6} className="mb-4">
                  <ProductCard product={product} onAddToCart={addToCart} />
                </Col>
              ))}
            </Row>
          </Col>

          {/* Cột hiển thị bảng tính tiền */}
          <Col lg={4} md={12}>
            <h3 className="mb-4 fw-bold text-uppercase text-secondary">Cart Status</h3>
            <CartSummary cartCount={cartCount} />
          </Col>
        </Row>
      </Container>

      {/* 4. Chân trang */}
      <Footer />
    </div>
  );
}

export default App;