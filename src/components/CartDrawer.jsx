export default function CartDrawer({ open, lines, subtotal, setQty, clear, onClose }) {
  return (
    <>
      <div className={`drawer ${open ? 'open' : ''}`}>
        <div className="drawer-header">
          <strong>Your Cart</strong>
          <button className="btn btn-ghost" onClick={onClose}>Close</button>
        </div>

        <div className="drawer-list">
          {lines.length === 0 ? (
            <div className="empty">Cart is empty.</div>
          ) : (
            lines.map(({ product, qty }) => (
              <div key={product.id} className="rowi">
                <img src={product.image} alt={product.title} />
                <div className="col">
                  <div className="title-sm">{product.title}</div>
                  <div className="muted">{product.category} • {product.rating.toFixed(1)}★</div>
                </div>
                <div className="qty">
                  <button className="chip-btn" onClick={() => setQty(product.id, qty - 1)}>-</button>
                  <span>{qty}</span>
                  <button className="chip-btn" onClick={() => setQty(product.id, qty + 1)}>+</button>
                  <button className="chip-btn" onClick={() => setQty(product.id, 0)}>x</button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="drawer-total">
          <div className="row">
            <div>
              <div className="muted">Subtotal</div>
              <div className="price">${subtotal.toFixed(2)}</div>
            </div>
            <div className="spacer" />
            <button className="btn">Checkout</button>
            <button className="btn btn-danger" onClick={clear}>Clear</button>
          </div>
        </div>
      </div>

      {open && <div className="overlay" onClick={onClose} />}
    </>
  );
}
