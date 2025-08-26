// Lightweight "API" that merges DummyJSON with local admin changes.

const DUMMY_BASE = "https://dummyjson.com";
const LS_KEY = "admin_products_custom"; // persisted edits/adds/deletes

// Helpers
function loadLocal() {
  const raw = localStorage.getItem(LS_KEY);
  return raw ? JSON.parse(raw) : { created: [], updated: {}, deleted: [] };
}
function saveLocal(state) {
  localStorage.setItem(LS_KEY, JSON.stringify(state));
}
function normalizeProduct(p) {
  // Ensure consistent shape for UI (thumbnail exists, rating number, etc.)
  return {
    id: p.id,
    title: p.title,
    price: Number(p.price),
    category: p.category || "misc",
    rating: Number(p.rating ?? 4.0),
    thumbnail: p.thumbnail || p.image || (p.images?.[0] ?? ""),
    images: p.images ?? (p.image ? [p.image] : []),
    stock: p.stock ?? 0,
    brand: p.brand ?? "",
    description: p.description ?? "",
  };
}
function nextLocalId(created) {
  // Avoid clashing with DummyJSON's ids: use large offset
  const base = 100000;
  const maxLocal = created.reduce((m, p) => Math.max(m, p.id || 0), base);
  return Math.max(base, maxLocal) + 1;
}

// PUBLIC API
export async function fetchProducts() {
  const res = await fetch(`${DUMMY_BASE}/products?limit=200`);
  const data = await res.json();
  const remote = (data.products || []).map(normalizeProduct);

  const state = loadLocal();
  const created = state.created.map(normalizeProduct);

  // apply updates and deletes to remote
  const updatedMap = state.updated; // { [id]: partial }
  const deletedSet = new Set(state.deleted);

  const merged = remote
    .filter((p) => !deletedSet.has(p.id))
    .map((p) => normalizeProduct({ ...p, ...(updatedMap[p.id] ?? {}) }));

  // include created
  return [...created, ...merged];
}

export async function fetchCategories() {
  // Use whatever exists in local + remote
  const prods = await fetchProducts();
  return ["All", ...Array.from(new Set(prods.map((p) => p.category)))];
}

export async function addProduct(partial) {
  const state = loadLocal();
  const id = nextLocalId(state.created);
  const product = normalizeProduct({ id, ...partial });

  // Optional: fire-and-forget DummyJSON (will not persist globally)
  try {
    fetch(`${DUMMY_BASE}/products/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
  } catch {}

  state.created.push(product);
  saveLocal(state);
  return product;
}

export async function updateProduct(id, patch) {
  const state = loadLocal();

  // If it's a locally created product, update it directly in created list
  const i = state.created.findIndex((p) => p.id === id);
  if (i >= 0) {
    state.created[i] = normalizeProduct({ ...state.created[i], ...patch });
  } else {
    // Otherwise, record a patch for a DummyJSON product
    state.updated[id] = { ...(state.updated[id] || {}), ...patch };
    // Optional: demo call
    try {
      fetch(`${DUMMY_BASE}/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
    } catch {}
  }

  saveLocal(state);
  return true;
}

export async function deleteProduct(id) {
  const state = loadLocal();

  // If locally created, remove from created
  const beforeLen = state.created.length;
  state.created = state.created.filter((p) => p.id !== id);
  if (state.created.length === beforeLen) {
    // was a remote product: mark as deleted
    if (!state.deleted.includes(id)) state.deleted.push(id);
    // Optional: demo call
    try {
      fetch(`${DUMMY_BASE}/products/${id}`, { method: "DELETE" });
    } catch {}
  }

  saveLocal(state);
  return true;
}
