import React, { useEffect, useMemo, useState } from "react";
import "./Login.css";
import "./Product.css";
import { fetchProducts, fetchCategories } from "./productsService";

export default function Products() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("relevance");

  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(["All"]);

  // load products from the shared API service
  useEffect(() => {
    (async () => {
      const list = await fetchProducts();
      setProducts(list);
      const cats = await fetchCategories();
      setCategories(cats);
    })();
  }, []);

  // restore cart
  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const INR = (usd) => `₹${(usd * 83).toFixed(0)}`;

  // apply search + category + sort
  const filtered = useMemo(() => {
    let list = [...products];
    if (q.trim()) {
      const s = q.toLowerCase();
      list = list.filter((p) => p.title.toLowerCase().includes(s) || p.category.toLowerCase().includes(s));
    }
    if (cat !== "All") list = list.filter((p) => p.category === cat);
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "name-asc") list.sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [products, q, cat, sort]);

  // cart helpers
  const addToCart = (p) => {
    setCart((prev) => {
      const i = prev.findIndex((it) => it.id === p.id);
      if (i >= 0) {
        const copy = [...prev];
        copy[i] = { ...copy[i], qty: copy[i].qty + 1 };
        return copy;
      }
      return [...prev, { ...p, qty: 1 }];
    });
  };
  const inc = (id) => setCart((prev) => prev.map((it) => (it.id === id ? { ...it, qty: it.qty + 1 } : it)));
  const dec = (id) =>
    setCart((prev) => prev.map((it) => (it.id === id ? { ...it, qty: Math.max(0, it.qty - 1) } : it)).filter((it) => it.qty > 0));
  const removeItem = (id) => setCart((prev) => prev.filter((it) => it.id !== id));
  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((a, it) => a + it.qty, 0);
  const cartTotal = cart.reduce((a, it) => a + it.price * it.qty, 0);

  return (
    <div className="page" style={{ position: "relative" }}>
      {/* toolbar */}
      <div className="toolbar">
        <input className="input search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" />
        <select className="input select" value={cat} onChange={(e) => setCat(e.target.value)}>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select className="input select" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="relevance">Sort: Relevance</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="name-asc">Name: A → Z</option>
        </select>
      </div>

      {/* grid */}
      <div className="grid">
        {filtered.map((p) => (
          <div className="card" key={p.id}>
            <div className="thumb"><img src={p.thumbnail} alt={p.title} loading="lazy" /></div>
            <div className="info">
              <div className="title">{p.title}</div>
              <div className="meta"><span className="price">{INR(p.price)}</span> <span className="category">{p.category}</span></div>
              <div className="rating" aria-label={`Rating ${p.rating} out of 5`}>
                {"★".repeat(Math.round(p.rating || 0))}{"☆".repeat(5 - Math.round(p.rating || 0))}
                <span className="rating-num">{(p.rating || 0).toFixed(1)}</span>
              </div>
              <button className="btn-primary add" onClick={() => addToCart(p)}>Add to Cart</button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="empty">No products found.</div>}
      </div>

      {/* Floating small cart icon + popup (unchanged) */}
      <button
        onClick={() => setCartOpen((v) => !v)}
        style={{
          position: "fixed", bottom: 24, right: 24, width: 56, height: 56, borderRadius: "50%",
          background: "#7c3aed", color: "#fff", fontSize: 24, display: "flex", alignItems: "center",
          justifyContent: "center", boxShadow: "0 4px 10px rgba(0,0,0,0.2)", border: "none", cursor: "pointer",
        }}
        aria-label="Open cart"
      >
        🛒
        {cartCount > 0 && (
          <span style={{
            position: "absolute", top: 8, right: 8, background: "red", color: "#fff",
            borderRadius: "50%", fontSize: 12, fontWeight: 700, width: 20, height: 20,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            {cartCount}
          </span>
        )}
      </button>

      {cartOpen && (
        <div style={{
          position: "fixed", bottom: 90, right: 24, width: 300, maxHeight: 400, overflowY: "auto",
          background: "#fff", border: "1px solid #ddd", borderRadius: 12, boxShadow: "0 6px 20px rgba(0,0,0,0.15)", padding: 12, zIndex: 100,
        }}>
          <h4 style={{ margin: "0 0 12px 0" }}>Your Cart</h4>
          {cart.length === 0 ? (
            <div style={{ opacity: 0.7 }}>Cart is empty.</div>
          ) : (
            <>
              {cart.map((it) => (
                <div key={it.id} style={{ display: "flex", alignItems: "center", marginBottom: 10 }}>
                  <img src={it.thumbnail} alt={it.title} style={{ width: 40, height: 40, objectFit: "cover", borderRadius: 6, marginRight: 8 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{it.title}</div>
                    <div style={{ fontSize: 12, opacity: 0.7 }}>{INR(it.price)}</div>
                    <div>
                      <button onClick={() => dec(it.id)}>−</button>
                      <span style={{ margin: "0 6px" }}>{it.qty}</span>
                      <button onClick={() => inc(it.id)}>+</button>
                    </div>
                  </div>
                  <button onClick={() => removeItem(it.id)} style={{ color: "red" }}>✕</button>
                </div>
              ))}
              <div style={{ fontWeight: 700, marginTop: 8 }}>Total: {INR(cartTotal)}</div>
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <button style={{ flex: 1 }} onClick={clearCart}>Clear</button>
                <button style={{ flex: 2, background: "#7c3aed", color: "#fff", borderRadius: 6 }}>Checkout</button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
