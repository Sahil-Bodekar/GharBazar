import { useEffect, useState } from "react";
import axios from "axios";
import Auth from "./Auth";
import SellForm from "./SellForm";
import Filters from "./Filters";

const API = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/listings`;
const headers = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

function App() {
  const [listings, setListings] = useState([]);
  const [filters, setFilters] = useState({});
  const [message, setMessage] = useState("Loading...");
  const [editing, setEditing] = useState(null);
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user")),
  );

  useEffect(() => {
    axios
      .get(API, { params: filters })
      .then((res) => {
        setListings(res.data);
        setMessage(res.data.length ? "" : "listing not found");
      })
      .catch(() => setMessage("server connection problem"));
  }, [filters]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setEditing(null);
  };

  const saved = (item) => {
    setListings((old) =>
      old.some((x) => x._id === item._id)
        ? old.map((x) => (x._id === item._id ? item : x))
        : [item, ...old],
    );
    setEditing(null);
    setMessage("");
  };

  const remove = async (id) => {
    if (!window.confirm("are you sure you want to delete?")) return;
    try {
      await axios.delete(`${API}/${id}`, { headers: headers() });
      setListings((old) => old.filter((x) => x._id !== id));
      if (editing?._id === id) setEditing(null);
    } catch (err) {
      alert(err.response?.data?.message || "not deleted");
    }
  };

  const contact = async (item) => {
    if (!user) return alert("Login first to contact");
    try {
      const res = await axios.get(`${API}/${item._id}/contact`, {
        headers: headers(),
      });
      let phone = res.data.phone.replace(/\D/g, ""); // sirf digits
      if (phone.length === 10) phone = "91" + phone; // India code
      const text = `Hi ${res.data.name}, kya "${item.title}" abhi available hai?`;
      window.location.href = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    } catch (err) {
      alert(err.response?.data?.message || "Contact not found");
    }
  };

  return (
    <div className="page">
      <header className="mb-6 flex items-center justify-between">
        <h1>GharBazar 🛋️</h1>
        {user && (
          <div className="flex items-center gap-3">
            <span>Hi, {user.name}</span>
            <button onClick={logout}>Logout</button>
          </div>
        )}
      </header>

      {user ? (
        <SellForm
          key={editing?._id || "new"}
          editing={editing}
          onSaved={saved}
          onCancel={() => setEditing(null)}
        />
      ) : (
        <Auth onLogin={setUser} />
      )}

      <Filters onSearch={setFilters} />
      {message && <p>{message}</p>}

      <div className="listings">
        {listings.map((item) => (
          <div className="card flex flex-col" key={item._id}>
            {item.images?.[0] ? (
              <img
                src={item.images[0]}
                alt={item.title}
                className="mb-3 h-44 w-full rounded-lg object-cover"
              />
            ) : (
              <div className="mb-3 flex h-44 items-center justify-center rounded-lg bg-stone-100 text-5xl">
                🪑
              </div>
            )}
            <h3>{item.title}</h3>
            <p className="price">₹{item.price}</p>
            <p className="text-sm text-stone-500">
              {item.city} · {item.condition}
            </p>
            <p className="my-2 text-sm">{item.description}</p>

            <div className="mt-auto flex gap-2">
              {user && item.seller === user.id ? (
                <>
                  <button
                    onClick={() => {
                      setEditing(item);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="delete !mt-0"
                    onClick={() => remove(item._id)}
                  >
                    Delete
                  </button>
                </>
              ) : (
                <button onClick={() => contact(item)}>WhatsApp Seller</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
