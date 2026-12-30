import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "./Sidebar";

const API = "http://localhost:5000";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null")
  );
  const [activeTab, setActiveTab] = useState("dashboard");
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [regName, setRegName] = useState("");
  const [role, setRole] = useState("user");

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${API}/products`, { headers });
      setProducts(res.data);
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to fetch products");
      if (err.response?.status === 401) handleLogout();
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${API}/users`, { headers });
      setUsers(res.data);
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to fetch users");
    }
  };

  useEffect(() => {
    if (token && user) fetchProducts();
  }, [token]);

  useEffect(() => {
    if (token && user?.role === "admin" && activeTab === "users") {
      fetchUsers();
    }
  }, [activeTab]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await axios.post(`${API}/login`, { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setToken(res.data.token);
      setUser(res.data.user);
      setActiveTab("dashboard");
    } catch (err) {
      setMessage(err.response?.data?.message || "Login failed");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      await axios.post(`${API}/register`, {
        name: regName,
        email,
        password,
        role,
      });
      setMessage("Registered successfully! Now login.");
      setIsRegister(false);
      setPassword("");
    } catch (err) {
      setMessage(err.response?.data?.message || "Register failed");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
    setProducts([]);
    setUsers([]);
    setActiveTab("dashboard");
    setMessage("");
    setIsRegister(false);
  };

  const addProduct = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      await axios.post(
        `${API}/products`,
        { name, price: Number(price) },
        { headers }
      );
      setName("");
      setPrice("");
      setMessage("Product added successfully!");
      await fetchProducts();
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to add product");
    }
  };

  const deleteProduct = async (id) => {
    setMessage("");
    try {
      await axios.delete(`${API}/products/${id}`, { headers });
      setMessage("Product deleted successfully!");
      await fetchProducts();
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to delete product");
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    setMessage("");
    try {
      await axios.delete(`${API}/users/${id}`, { headers });
      setMessage("User deleted successfully!");
      await fetchUsers();
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to delete user");
    }
  };

  const changeRole = async (id, newRole) => {
    setMessage("");
    try {
      await axios.put(
        `${API}/users/${id}/role`,
        { role: newRole },
        { headers }
      );
      setMessage("Role updated successfully!");
      await fetchUsers();
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to update role");
    }
  };

  if (!token || !user) {
    return (
      <div style={{ padding: "40px", maxWidth: "350px", fontFamily: "Arial", margin: "50px auto" }}>
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          <button
            onClick={() => { setIsRegister(false); setMessage(""); }}
            style={{ flex: 1, padding: "10px", background: !isRegister ? "#2563EB" : "#E5E7EB", color: !isRegister ? "white" : "black", border: "none", cursor: "pointer" }}
          >
            Login
          </button>
          <button
            onClick={() => { setIsRegister(true); setMessage(""); }}
            style={{ flex: 1, padding: "10px", background: isRegister ? "#2563EB" : "#E5E7EB", color: isRegister ? "white" : "black", border: "none", cursor: "pointer" }}
          >
            Register
          </button>
        </div>

        <h2>{isRegister ? "Register" : "Login"}</h2>

        <form onSubmit={isRegister ? handleRegister : handleLogin}>
          {isRegister && (
            <input
              type="text"
              placeholder="Name"
              value={regName}
              onChange={(e) => setRegName(e.target.value)}
              required
              style={{ width: "100%", padding: "10px", marginBottom: "10px", boxSizing: "border-box" }}
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: "100%", padding: "10px", marginBottom: "10px", boxSizing: "border-box" }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: "100%", padding: "10px", marginBottom: "10px", boxSizing: "border-box" }}
          />
          {isRegister && (
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          )}
          <button type="submit" style={{ width: "100%", padding: "10px", background: "#2563EB", color: "white", border: "none", cursor: "pointer" }}>
            {isRegister ? "Register" : "Login"}
          </button>
        </form>

        {message && (
          <p style={{ color: message.includes("successfully") ? "green" : "red" }}>
            {message}
          </p>
        )}
      </div>
    );
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Arial" }}>
      <Sidebar
        role={user.role}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
      />

      <div style={{ padding: "30px", flex: 1, background: "#F8FAFC" }}>
        {activeTab === "dashboard" && (
          <div>
            <h2>Welcome, {user.name}</h2>
            <p>Your Role: <strong>{user.role.toUpperCase()}</strong></p>
            <h3>Dashboard</h3>
            <p>Welcome to your RBAC Dashboard.</p>
          </div>
        )}

        {activeTab === "products" && (
          <div>
            <h2>Products Management</h2>
            {user.role === "admin" && (
              <form onSubmit={addProduct} style={{ display: "flex", gap: "10px", margin: "20px 0", flexWrap: "wrap" }}>
                <input type="text" placeholder="Product name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} min="0" required />
                <button type="submit">Add Product</button>
              </form>
            )}
            {message && <p style={{ color: "green" }}>{message}</p>}
            <h3>Product List</h3>
            {products.length === 0 ? (
              <p>No products yet.</p>
            ) : (
              products.map((p) => (
                <div key={p._id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", border: "1px solid #ddd", marginBottom: "8px", background: "white" }}>
                  <span>{p.name} - Rs.{p.price}</span>
                  {user.role === "admin" && (
                    <button onClick={() => deleteProduct(p._id)} style={{ color: "white", background: "red", border: "none", padding: "7px 12px", cursor: "pointer" }}>
                      Delete
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === "users" && user.role === "admin" && (
          <div>
            <h2>Manage Users</h2>
            {message && <p style={{ color: "green" }}>{message}</p>}
            {users.length === 0 ? (
              <p>No users found.</p>
            ) : (
              users.map((u) => (
                <div key={u._id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", border: "1px solid #ddd", marginBottom: "8px", background: "white", flexWrap: "wrap", gap: "10px" }}>
                  <span>
                    <strong>{u.name}</strong><br />
                    {u.email} - <strong>{u.role.toUpperCase()}</strong>
                  </span>
                  <span style={{ display: "flex", gap: "8px" }}>
                    {u.role === "user" ? (
                      <button onClick={() => changeRole(u._id, "admin")} style={{ background: "#2563EB", color: "white", border: "none", padding: "7px 12px", cursor: "pointer" }}>
                        Make Admin
                      </button>
                    ) : (
                      <button onClick={() => changeRole(u._id, "user")} style={{ background: "#F59E0B", color: "white", border: "none", padding: "7px 12px", cursor: "pointer" }}>
                        Make User
                      </button>
                    )}
                    <button onClick={() => deleteUser(u._id)} style={{ background: "red", color: "white", border: "none", padding: "7px 12px", cursor: "pointer" }}>
                      Delete
                    </button>
                  </span>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === "reports" && user.role === "admin" && (
          <div>
            <h2>Reports</h2>
            <p>Welcome to the Reports section.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;