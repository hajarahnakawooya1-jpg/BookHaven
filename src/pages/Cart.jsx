
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Cart({ cart, updateCartQuantity, removeFromCart, clearCart }) {
  const [checkoutNotice, setCheckoutNotice] = useState('')
  const itemCount = cart.reduce((count, book) => count + book.quantity, 0)
  const subtotal = cart.reduce(
    (sum, book) => sum + book.price * book.quantity,
    0
  )
  const delivery = 0
  const total = subtotal + delivery

  return (
    <main className="shop-page">
      <div className="shop-heading">
        <h1>My Shopping Cart</h1>
        <p>
          You have {itemCount} {itemCount === 1 ? 'book' : 'books'} in your cart.
        </p>
      </div>

      {checkoutNotice ? (
        <div className="cart-empty cart-confirmation" role="status">
          <span className="cart-confirmation-icon" aria-hidden="true">✓</span>
          <h2>Order placed successfully</h2>
          <p>{checkoutNotice}</p>
          <Link className="cart-primary-button" to="/shop">
            Continue shopping
          </Link>
        </div>
      ) : cart.length === 0 ? (
        <div className="cart-empty">
          <p>Your cart is currently empty.</p>
          <Link className="cart-primary-button" to="/shop">
            Browse books
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map(book => (
              <article className="cart-item" key={book.id}>
                {book.image ? (
                  <img src={book.image} alt={`Cover of ${book.title}`} />
                ) : (
                  <div className="cart-cover-placeholder" role="img" aria-label={`Book cover needed for ${book.title}`}>
                    <span>BOOK COVER</span>
                    <strong>{book.title}</strong>
                  </div>
                )}
                <div className="cart-item-info">
                  <h2>{book.title}</h2>
                  <p>By {book.author}</p>
                  <span className="cart-item-category">{book.category}</span>
                  <div className="cart-item-actions">
                    <div className="cart-quantity" aria-label={`Quantity for ${book.title}`}>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(book.id, book.quantity - 1)
                        }
                        disabled={book.quantity <= 1}
                        aria-label={`Decrease quantity of ${book.title}`}
                      >
                        -
                      </button>
                      <span aria-live="polite">{book.quantity}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(book.id, book.quantity + 1)
                        }
                        disabled={Number(book.stock) > 0 && book.quantity >= book.stock}
                        aria-label={`Increase quantity of ${book.title}`}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="cart-remove-button"
                      type="button"
                      onClick={() => removeFromCart(book.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="cart-item-price">
                  <span>Unit price</span>
                  <strong>UGX {book.price.toLocaleString('en-UG')}</strong>
                  <span>Line total</span>
                  <strong>
                    UGX {(book.price * book.quantity).toLocaleString('en-UG')}
                  </strong>
                </div>
              </article>
            ))}
            <Link className="cart-continue-link" to="/shop">
              Continue shopping
            </Link>
          </div>

          <aside className="cart-summary">
            <h2>Order Summary</h2>
            <p className="cart-summary-line">
              <span>Items ({itemCount})</span>
              <strong>{itemCount}</strong>
            </p>
            <p className="cart-summary-line">
              <span>Subtotal</span>
              <strong>UGX {subtotal.toLocaleString('en-UG')}</strong>
            </p>
            <p className="cart-summary-line">
              <span>Delivery</span>
              <strong>{delivery === 0 ? 'Free' : `UGX ${delivery.toLocaleString('en-UG')}`}</strong>
            </p>
            <p className="cart-total">
              <span>Total</span>
              <strong>UGX {total.toLocaleString('en-UG')}</strong>
            </p>
            <button
              className="cart-primary-button"
              type="button"
              onClick={() => {
                clearCart()
                setCheckoutNotice(
                  `Your order of ${itemCount} ${itemCount === 1 ? 'book' : 'books'} has been received.`
                )
              }}
            >
              Proceed to checkout
            </button>
            <p className="cart-summary-note">
              Taxes are included. Delivery is free for this order.
            </p>
          </aside>
        </div>
      )}
    </main>
  )
}

export default Cart
