import React, { useEffect, useMemo, useState } from "react";
import { fetchProducts, addProduct, updateProduct, deleteProduct } from "./productsService";

const INR = (n) => `₹${(n * 83).toFixed(0)}`;

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("title-asc");
  const [showForm, setShowForm] = useState(false);
  const emptyForm = { id: null, title: "", price: "", category: "", stock: "", thumbnail: "" };
  const [form, setForm] = useState(emptyForm);

  // Load from shared service
  useEffect(() => {
    (async () => {
      const list = await fetchProducts();
      setProducts(list);
    })();
  }, []);

  const filtered = useMemo(() => {
    let list = [...products];
    if (q.trim()) {
      const s = q.toLowerCase();
      list = list.filter(p => p.title.toLowerCase().includes(s) || p.category.toLowerCase().includes(s));
    }
    if (sort === "title-asc")  list.sort((a,b)=>a.title.localeCompare(b.title));
    if (sort === "title-desc") list.sort((a,b)=>b.title.localeCompare(a.title));
    if (sort === "price-asc")  list.sort((a,b)=>a.price - b.price);
    if (sort === "price-desc") list.sort((a,b)=>b.price - a.price);
    if (sort === "stock-asc")  list.sort((a,b)=>(a.stock??0) - (b.stock??0));
    if (sort === "stock-desc") list.sort((a,b)=>(b.stock??0) - (a.stock??0));
    return list;
  }, [products, q, sort]);

  const startAdd = () => { setForm(emptyForm); setShowForm(true); };
  const startEdit = (p) => { setForm({ id: p.id, title: p.title, price: p.price, category: p.category, stock: p.stock ?? 0, thumbnail: p.thumbnail || "" }); setShowForm(true); };
  const cancelForm = () => { setShowForm(false); setForm(emptyForm); };

  const saveForm = async (e) => {
    e.preventDefault();
    const body = {
      title: form.title.trim(),
      category: form.category.trim(),
      price: parseFloat(form.price || 0),
      stock: parseInt(form.stock || 0, 10),
      thumbnail: form.thumbnail?.trim(),
    };
    if (!body.title || !body.category) return alert("Title and Category are required.");
    if (Number.isNaN(body.price) || Number.isNaN(body.stock)) return alert("Enter valid price/stock.");

    if (form.id == null) {
      await addProduct(body);
    } else {
      await updateProduct(form.id, body);
    }
    const list = await fetchProducts();
    setProducts(list);
    cancelForm();
  };

  const onDelete = async (id) => {
    if (window.confirm("Delete this product?")) {
      await deleteProduct(id);
      const list = await fetchProducts();
      setProducts(list);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2 style={{ marginTop: 0 }}>Admin Dashboard</h2>

      {/* Controls */}
      <div style={{ display:"flex", gap:8, marginBottom:12, flexWrap:"wrap" }}>
        <input placeholder="Search title/category…" value={q} onChange={(e)=>setQ(e.target.value)} style={input} />
        <select value={sort} onChange={(e)=>setSort(e.target.value)} style={input}>
          <option value="title-asc">Title A→Z</option>
          <option value="title-desc">Title Z→A</option>
          <option value="price-asc">Price Low→High</option>
          <option value="price-desc">Price High→Low</option>
          <option value="stock-asc">Stock Low→High</option>
          <option value="stock-desc">Stock High→Low</option>
        </select>
        <button style={btnPrimary} onClick={startAdd}>+ Add</button>
      </div>

      {/* Table */}
      <div style={{ overflowX: "auto" }}>
        <table style={table}>
          <thead>
            <tr>
              <th>ID</th><th>Title</th><th>Category</th>
              <th style={{textAlign:"right"}}>Price</th>
              <th style={{textAlign:"right"}}>Stock</th>
              <th style={{ width: 140 }}></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td style={{ display:"flex", alignItems:"center", gap:8 }}>
                  {p.thumbnail && <img src={p.thumbnail} alt="" width={28} height={28} style={{ borderRadius:6, objectFit:"cover" }} />}
                  {p.title}
                </td>
                <td>{p.category}</td>
                <td style={{textAlign:"right"}}>{INR(p.price)}</td>
                <td style={{textAlign:"right"}}>{p.stock ?? 0}</td>
                <td>
                  <div style={{ display:"flex", gap:8, justifyContent:"flex-end" }}>
                    <button style={btnGhost} onClick={()=>startEdit(p)}>Edit</button>
                    <button style={{...btnGhost, color:"#b91c1c"}} onClick={()=>onDelete(p.id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={6} style={{ padding:16, textAlign:"center", opacity:0.6 }}>No products found.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Inline form */}
      {showForm && (
        <form onSubmit={saveForm} style={{ marginTop: 12, paddingTop: 12, borderTop:"1px solid #eee", display:"grid", gap: 8, gridTemplateColumns:"1fr 1fr 1fr 1fr 1.2fr auto" }}>
          <input style={input} placeholder="Title" value={form.title} onChange={(e)=>setForm(f=>({...f, title:e.target.value}))} required />
          <input style={input} placeholder="Category" value={form.category} onChange={(e)=>setForm(f=>({...f, category:e.target.value}))} required />
          <input style={input} type="number" step="0.01" min="0" placeholder="Price (USD)" value={form.price} onChange={(e)=>setForm(f=>({...f, price:e.target.value}))} required />
          <input style={input} type="number" step="1" min="0" placeholder="Stock" value={form.stock} onChange={(e)=>setForm(f=>({...f, stock:e.target.value}))} required />
          <input style={input} placeholder="Image URL (thumbnail)" value={form.thumbnail} onChange={(e)=>setForm(f=>({...f, thumbnail:e.target.value}))} />
          <div style={{ display:"flex", gap:8 }}>
            <button type="submit" style={btnPrimary}>{form.id == null ? "Save" : "Update"}</button>
            <button type="button" style={btnGhost} onClick={()=>{ setShowForm(false); setForm(emptyForm); }}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
}

/* tiny styles */
const input = { padding:"8px 10px", border:"1px solid #e5e7eb", borderRadius:10, outline:"none" };
const table = { width:"100%", borderCollapse:"separate", borderSpacing:0 };
const btnPrimary = { background:"#7c3aed", color:"#fff", border:"none", borderRadius:10, padding:"8px 12px", cursor:"pointer", fontWeight:700 };
const btnGhost = { background:"transparent", color:"#111827", border:"1px solid #e5e7eb", borderRadius:10, padding:"6px 10px", cursor:"pointer", fontWeight:600 };
