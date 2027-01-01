import { useState } from "react";
import axios from "axios";

const BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";
const empty = {
  title: "",
  description: "",
  price: "",
  category: "chair",
  condition: "good",
  city: "",
};

function SellForm({ editing, onSaved, onCancel }) {
  const [form, setForm] = useState(() =>
    editing
      ? Object.fromEntries(Object.keys(empty).map((k) => [k, editing[k]]))
      : empty,
  );
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const formElement = e.target;
    setError("");
    setLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      };
      const body = { ...form };

      if (file) {
        const data = new FormData();
        data.append("image", file);
        const up = await axios.post(`${BASE}/api/upload`, data, { headers });
        body.images = [up.data.url]; // nayi photo na ho to purani rahegi
      }

      const res = editing
        ? await axios.put(`${BASE}/api/listings/${editing._id}`, body, {
            headers,
          })
        : await axios.post(`${BASE}/api/listings`, body, { headers });

      onSaved(res.data);
      setForm(empty);
      setFile(null);
      formElement.reset();
    } catch (err) {
      setError(err.response?.data?.message || "Save nahi hua");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth" onSubmit={submit}>
      <h2>{editing ? "Edit Listing" : "Sell Furniture"}</h2>
      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={change}
        required
      />
      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={change}
        required
      />
      <input
        name="price"
        type="number"
        min="0"
        placeholder="Price"
        value={form.price}
        onChange={change}
        required
      />
      <select name="category" value={form.category} onChange={change}>
        {["sofa", "bed", "table", "chair", "wardrobe", "storage", "other"].map(
          (c) => (
            <option key={c}>{c}</option>
          ),
        )}
      </select>
      <select name="condition" value={form.condition} onChange={change}>
        {["like-new", "good", "fair"].map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <input
        name="city"
        placeholder="City"
        value={form.city}
        onChange={change}
        required
      />
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files[0] || null)}
      />
      {error && <p className="error">{error}</p>}
      <button type="submit" disabled={loading}>
        {loading ? "Saving..." : editing ? "Update" : "Add Listing"}
      </button>
      {editing && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default SellForm;
