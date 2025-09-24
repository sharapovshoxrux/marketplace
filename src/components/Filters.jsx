export default function Filters({
  search, setSearch,
  category, setCategory,
  sort, setSort,
  minPrice, setMinPrice,
  maxPrice, setMaxPrice,
  categories,
  onReset
}) {
  return (
    <header className="topbar">
      <div className="wrap">
        <div className="brand">
          <span className="logo-dot" />
          <strong>Marketplace</strong>
        </div>

        <div className="controls">
          <input
            className="input"
            placeholder="Search products"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select className="select" value={category} onChange={e => setCategory(e.target.value)}>
            {['All', ...categories].map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select className="select" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="relevance">Sort: Relevance</option>
            <option value="priceAsc">Price ↑</option>
            <option value="priceDesc">Price ↓</option>
            <option value="ratingDesc">Top Rated</option>
          </select>

          <input
            className="input"
            type="number"
            min="0"
            placeholder="Min $"
            value={minPrice}
            onChange={e => setMinPrice(e.target.value)}
          />
          <input
            className="input"
            type="number"
            min="0"
            placeholder="Max $"
            value={maxPrice}
            onChange={e => setMaxPrice(e.target.value)}
          />

          <button className="btn" onClick={onReset}>Reset</button>
        </div>

        <button className="btn cart-btn" data-role="open-cart">
          Cart <span className="badge" data-role="cart-count">0</span>
        </button>
      </div>
    </header>
  );
}
