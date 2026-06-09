import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { FaShoppingCart } from 'react-icons/fa';

function ProductCard({ product, onAddToCart }) {
  // Nhận dữ liệu product và hàm tăng số lượng giỏ hàng từ component cha (App.jsx)
  const { name, price, image, description } = product;

  return (
    <Card style={{ width: '100%', marginBottom: '20px' }} className="shadow-sm h-100">
      <Card.Img 
        variant="top" 
        src={image || "https://via.placeholder.com/300x200?text=No+Image"} 
        style={{ height: '220px', objectFit: 'cover' }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="fw-bold fs-5">{name}</Card.Title>
        <Card.Text className="text-secondary flex-grow-1 text-truncate-2">
          {description}
        </Card.Text>
        <div className="d-flex justify-content-between align-items-center mt-3">
          <span className="text-danger fw-bold fs-5">${price}</span>
          <Button variant="dark" onClick={onAddToCart} className="d-flex align-items-center gap-2">
            <FaShoppingCart /> Buy
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;