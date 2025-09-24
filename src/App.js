import React, { useMemo, useState, useEffect } from 'react';
import { MOCK } from './data/mock';
import Filters from './components/Filters';
import ProductGrid from './components/ProductGrid';
import CartDrawer from './components/CartDrawer';
import './index.css';

const fmt = n => `$${n.toFixed(2)}`;

export default function App() {
  // filters
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('relevance');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  // cart: { id: qty }
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cart')) ?? {}; } catch { return {}; }
  });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
    const el = document.querySelector('[data-role="cart-count"]');
    if (el) el.textContent = Object.values(cart).reduce((a,b) => a + b, 0);
  }, [cart]);

  useEffect(() => {
    const openBtn = document.querySelector('[data-role="open-cart"]');
    if (openBtn) openBtn.onclick = () => setOpen(true);
    const onEsc = e => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, []);

  const categories = useMemo(() => Array.from(new Set(MOCK.map(p => p.category))), []);

  const products = useMemo(() => {
    let list = [...MOCK];
    if (search.trim()) list = list.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
    if (category !== 'All') list = list.filter(p => p.category === category);
    const lo = parseFloat(minPrice);
    const hi = parseFloat(maxPrice);
    if (!Number.isNaN(lo)) list = list.filter(p => p.price >= lo);
    if (!Number.isNaN(hi)) list = list.filter(p => p.price <= hi);
    if (sort === 'priceAsc') list.sort((a,b) => a.price - b.price);
    if (sort === 'priceDesc') list.sort((a,b) => b.price - a.price);
    if (sort === 'ratingDesc') list.sort((a,b) => b.rating - a.rating);
    return list;
  }, [search, category, minPrice, maxPrice, sort]);

  const add = (id, n = 1) =>
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + n }));

  const setQty = (id, q) =>
    setCart(prev => {
      const copy = { ...prev };
      if (q <= 0) delete copy[id]; else copy[id] = q;
      return copy;
    });

  const clear = () => setCart({});

  const lines = useMemo(() =>
    Object.entries(cart)
      .map(([id, qty]) => ({ qty, product: MOCK.find(p => p.id === Number(id)) }))
      .filter(x => x.product)
  , [cart]);

  const subtotal = useMem
