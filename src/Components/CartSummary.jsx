import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import ListGroup from 'react-bootstrap/ListGroup';

function CartSummary({ cartCount }) {
  // Giả định giá trung bình mỗi sản phẩm là $50 để tính tổng tiền tự động thay đổi theo số lượng
  const itemPrice = 50; 
  const subtotal = cartCount * itemPrice;
  const shipping = cartCount > 0 ? 10 : 0; // Nếu có hàng thì phí ship $10, ngược lại bằng 0
  const total = subtotal + shipping;

  return (
    <Card className="shadow-sm">
      <Card.Header className="bg-dark text-white fw-bold py-3">
        Order Summary
      </Card.Header>
      <Card.Body>
        <ListGroup variant="flush">
          <ListGroup.Item className="d-flex justify-content-between align-items-center px-0">
            Selected Items:
            <span className="fw-bold text-primary">{cartCount} items</span>
          </ListGroup.Item>
          <ListGroup.Item className="d-flex justify-content-between align-items-center px-0">
            Subtotal:
            <span>${subtotal.toFixed(2)}</span>
          </ListGroup.Item>
          <ListGroup.Item className="d-flex justify-content-between align-items-center px-0">
            Shipping Fee:
            <span>${shipping.toFixed(2)}</span>
          </ListGroup.Item>
          <ListGroup.Item className="d-flex justify-content-between align-items-center px-0 fs-5 fw-bold text-danger">
            Total Payment:
            <span>${total.toFixed(2)}</span>
          </ListGroup.Item>
        </ListGroup>
        <Button 
          variant="danger" 
          className="w-100 mt-3 py-2 fw-bold" 
          disabled={cartCount === 0}
        >
          Proceed to Checkout
        </Button>
      </Card.Body>
    </Card>
  );
}

export default CartSummary;