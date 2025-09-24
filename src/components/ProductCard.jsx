export default function ProductCard({ p, onAdd }) {
  return (
    <div className="card">
      <div className="card-img-wrap">
        <img src={p.image} alt={p.title} loading="lazy" />
      </div>
      <div className="card-body">
        <div className="card-title">{p.title}</div>
        <div className="card-meta">{p.category} • {p.rating.toFixed(1)}★</div>
        <div className="row">
          <div className="price">${p.price.toFixed(2)}</div>
          <div className="spacer" />
          <button className="btn btn-primary" onClick={() => onAdd(p.id)}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}
