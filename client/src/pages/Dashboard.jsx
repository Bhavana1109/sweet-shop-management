import { useEffect, useState } from 'react';
import { toast } from "react-toastify";
import API from '../api';
import SweetCard from '../components/SweetCard';

export default function Dashboard() {
  const [sweets, setSweets] = useState([]);
  const [query, setQuery] = useState('');
  const [editingSweet, setEditingSweet] = useState(null);
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const load = async () => {
    try {
      const res = await API.get('/api/sweets');
      setSweets(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // ✅ Correct handlePurchase (sweet, qty)
  const handlePurchase = async (sweet, qty = 1) => {
    try {
      await API.post(`/api/sweets/${sweet._id}/purchase`, { quantity: qty });
      load();
      toast.success(`Purchased ${qty} ${sweet.name}(s) for ₹${qty * sweet.price}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Purchase failed");
    }
  };

   // ✅ Delete with toast
  const handleDelete = async (id) => {
    if (!confirm('Delete this sweet?')) return;
    try {
      await API.delete(`/api/sweets/${id}`);
      load();
      toast.info("Sweet deleted");
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed");
    }
  };

  // ✅ Restock with toast
  const handleRestock = async (id) => {
    try {
      await API.post(`/api/sweets/${id}/restock`, { quantity: 10 });
      load();
      toast.success("Sweet restocked +10");
    } catch (err) {
      toast.error(err.response?.data?.message || "Restock failed");
    }
  };

  const handleEdit = (sweet) => {
    setEditingSweet(sweet);
  };

  const filtered = sweets.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ maxWidth: 900, margin: '24px auto' }}>
      {/* Search + Add Sweet row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <input
          placeholder="Search by name"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ccc', flex: '1', maxWidth: '300px' }}
        />
        {user?.role === 'admin' && (
          <div style={{ marginLeft: '20px' }}>
            <AdminPanel onCreated={load} />
          </div>
        )}
      </div>

      {/* Sweet cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 12 }}>
        {filtered.map((s) => (
          <SweetCard
            key={s._id}
            sweet={s}
            onPurchase={handlePurchase}   // ✅ passes correct handler
            onDelete={handleDelete}
            onRestock={handleRestock}
            onEdit={handleEdit}
            isAdmin={user?.role === 'admin'}
          />
        ))}
      </div>

      {/* Admin: show Edit form */}
      {user?.role === 'admin' && editingSweet && (
        <EditSweetForm
          sweet={editingSweet}
          onUpdated={() => {
            setEditingSweet(null);
            load();
            //toast.success("Sweet updated");
          }}
          onCancel={() => setEditingSweet(null)}
        />
      )}
    </div>
  );
}
// ... your Dashboard code exactly as you pasted ...

/* ---------------- AdminPanel ---------------- */
function AdminPanel({ onCreated }) {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');

  const create = async (e) => {
    e.preventDefault();
    try {
      await API.post('/api/sweets', {
        name,
        category,
        price: Number(price),
        quantity: Number(quantity),
      });
      setName('');
      setCategory('');
      setPrice('');
      setQuantity('');
      setShowForm(false);
      onCreated();
      toast.success("Sweet created successfully ✅");
    } catch (err) {
      toast.error(err.response?.data?.message || "Create failed ❌");
    }
  };

  return (
    <div>
      <button
        onClick={() => setShowForm(true)}
        style={{
          padding: '10px 16px',
          background: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: '500',
        }}
      >
        + Add Sweet
      </button>

      {showForm && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: 'white',
              padding: 20,
              borderRadius: 10,
              width: '400px',
              maxWidth: '90%',
            }}
          >
            <h3 style={{ marginBottom: 16 }}>Add New Sweet</h3>
            <form onSubmit={create}>
              <div><input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', marginBottom: 10, padding: 8 }} /></div>
              <div><input placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: '100%', marginBottom: 10, padding: 8 }} /></div>
              <div><input placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} style={{ width: '100%', marginBottom: 10, padding: 8 }} /></div>
              <div><input placeholder="Quantity" value={quantity} onChange={(e) => setQuantity(e.target.value)} style={{ width: '100%', marginBottom: 10, padding: 8 }} /></div>
              <div style={{ marginTop: 12, textAlign: 'right' }}>
                <button type="submit" style={{ background: '#3b82f6', color: 'white', padding: '8px 12px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}>Create</button>
                <button type="button" onClick={() => setShowForm(false)} style={{ marginLeft: 10, background: '#9ca3af', color: 'white', padding: '8px 12px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- EditSweetForm ---------------- */
function EditSweetForm({ sweet, onUpdated, onCancel }) {
  const [name, setName] = useState(sweet.name);
  const [category, setCategory] = useState(sweet.category);
  const [price, setPrice] = useState(sweet.price);
  const [quantity, setQuantity] = useState(sweet.quantity);

  const update = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/api/sweets/${sweet._id}`, {
        name,
        category,
        price: Number(price),
        quantity: Number(quantity),
      });
      onUpdated();
      toast.success("Sweet updated successfully ✏️");
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed ❌");
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(0,0,0,0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
      }}
    >
      <div
        style={{
          background: 'white',
          padding: 20,
          borderRadius: 10,
          width: '400px',
          maxWidth: '90%',
        }}
      >
        <h3 style={{ marginBottom: 16 }}>Edit Sweet</h3>
        <form onSubmit={update}>
          <div><input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', marginBottom: 10, padding: 8 }} /></div>
          <div><input placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: '100%', marginBottom: 10, padding: 8 }} /></div>
          <div><input placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} style={{ width: '100%', marginBottom: 10, padding: 8 }} /></div>
          <div><input placeholder="Quantity" value={quantity} onChange={(e) => setQuantity(e.target.value)} style={{ width: '100%', marginBottom: 10, padding: 8 }} /></div>
          <div style={{ marginTop: 12, textAlign: 'right' }}>
            <button type="submit" style={{ background: '#3b82f6', color: 'white', padding: '8px 12px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}>Update</button>
            <button type="button" onClick={onCancel} style={{ marginLeft: 10, background: '#9ca3af', color: 'white', padding: '8px 12px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
