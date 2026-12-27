import Auth from "./Auth";
import SellForm from "./SellForm";
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api/listings";

function App() {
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

  // page khulte hi ek baar chalega
  useEffect(() => {
    axios
      .get(API)
      .then((res) => {
        setListings(res.data);
        setMessage(res.data.length ? "" : "Abhi koi listing nahi hai");
      })
      .catch(() => setMessage("Server se connect nahi ho paya"));
  }, []);

  return (
    <div className="container">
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
      <div className="grid">
        {listings.map((item) => (
          <div className="card" key={item._id}>
            <h3>{item.title}</h3>
            <p>₹{item.price}</p>
            <p>
              {item.city} · {item.condition}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
