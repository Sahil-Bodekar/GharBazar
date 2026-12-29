import Auth from "./Auth";
import SellForm from "./SellForm";
import Filters from "./Filters";
import { useEffect, useState } from "react";
import axios from "axios";

const API = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/listings`;
console.log("MY API URL:", API);

function App() {
  const [filters, setFilters] = useState({});
  const [listings, setListings] = useState([]);
  const [message, setMessage] = useState("Loading...");
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user")),
  );

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Pakka delete karna hai?")) return;

    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${API}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setListings((old) => old.filter((item) => item._id !== id)); // screen se bhi hatao
    } catch (err) {
      alert(err.response?.data?.message || "Delete nahi hua");
    }
  };
  useEffect(() => {
    axios
      .get(API, { params: filters }) // URL me ?city=Pune jaisa jud jata hai
      .then((res) => {
        setListings(res.data);
        setMessage(res.data.length ? "" : "Koi listing nahi mili");
      })
      .catch(() => setMessage("Server se connect nahi ho paya"));
  }, [filters]); // filters badle to dobara chalega

  return (
    <div className="page">
      <h1>GharBazar 🛋️</h1>
      {user ? (
        <p>
          Hi, {user.name} <button onClick={logout}>Logout</button>
        </p>
      ) : (
        <Auth onLogin={setUser} />
      )}

      {message && <p>{message}</p>}

      {user && (
        <SellForm
          onAdded={(item) => {
            setListings((old) => [item, ...old]); // nayi listing sabse pehle
            setMessage("");
          }}
        />
      )}
      <Filters onSearch={setFilters} />
      <div className="listings">
        {listings.map((item) => (
          <div className="card" key={item._id}>
            {item.images?.[0] && (
              <img
                src={item.images[0]}
                alt={item.title}
                className="mb-3 h-40 w-full rounded-lg object-cover"
              />
            )}
            <h3>{item.title}</h3>
            <p className="price">₹{item.price}</p>
            <p>
              {item.city} · {item.condition}
            </p>
            {user && item.seller === user.id && (
              <button className="delete" onClick={() => handleDelete(item._id)}>
                Delete
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
