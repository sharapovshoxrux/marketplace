import ProductCard from './ProductCard';

export default function ProductGrid({ products, onAdd }) {
  if (!products.length) {
    return <div className="empty">No products match your filters.</div>;
  }
  return (
    <div className="cards">
      {products.map(p => (
        <ProductCard key={p.id} p={p} onAdd={onAdd} />
      ))}
    </div>
  );
}
