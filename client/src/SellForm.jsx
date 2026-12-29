import { useState } from "react";
import axios from "axios";

const API = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/listings`;
const empty = {
  title: "",
  description: "",
  price: "",
  category: "chair",
  condition: "good",
  city: "",
};

function SellForm({ onAdded }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formElement = e.target;
    setError("");
    setLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      };
      let images = [];

      if (file) {
        const data = new FormData();
        data.append("image", file);
        const up = await axios.post(
          API.replace("/api/listings", "/api/upload"),
          data,
          { headers },
        );
        images = [up.data.url];
      }

      const res = await axios.post(API, { ...form, images }, { headers });
      onAdded(res.data);
      setForm(empty);
      setFile(null);
      formElement.reset(); // file input khali
    } catch (err) {
      setError(err.response?.data?.message || "Listing add nahi hui");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth" onSubmit={handleSubmit}>
      <h2>Furniture Becho</h2>
      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
        required
      />
      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        required
      />
      <input
        name="price"
        type="number"
        min="0"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
        required
      />
      <select name="category" value={form.category} onChange={handleChange}>
        {["sofa", "bed", "table", "chair", "wardrobe", "storage", "other"].map(
          (c) => (
            <option key={c}>{c}</option>
          ),
        )}
      </select>
      <select name="condition" value={form.condition} onChange={handleChange}>
        {["like-new", "good", "fair"].map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <input
        name="city"
        placeholder="City"
        value={form.city}
        onChange={handleChange}
        required
      />
      {error && <p className="error">{error}</p>}
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files[0] || null)}
      />
      <button type="submit" disabled={loading}>
        {loading ? "Uploading..." : "Add Listing"}
      </button>
    </form>
  );
}

export default SellForm;
