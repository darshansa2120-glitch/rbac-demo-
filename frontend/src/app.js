import { useEffect, useState } from “react”;
import axios from “axios”;

const API = “http://localhost:5000”;

function App() {
const [token, setToken] = useState(localStorage.getItem(“token”));
const [user, setUser] = useState(
JSON.parse(localStorage.getItem(“user”) || “null”)
);
const [products, setProducts] = useState([]);
const [email, setEmail] = useState(“”);
const [password, setPassword] = useState(“”);
const [name, setName] = useState(“”);
const [price, setPrice] = useState(“”);
const [message, setMessage] = useState(“”);

const headers = { Authorization: Bearer ${token} };

const fetchProducts = async () => {
try {
const res = await axios.get(${API}/products, { headers });
setProducts(res.data);
} catch {
handleLogout();
}
};

useEffect(() => {
if (token) fetchProducts();
}, [token]);

const handleLogin = async (e) => {
e.preventDefault();
setMessage(“”);
try {
const res = await axios.post(${API}/login, { email, password });
localStorage.setItem(“token”, res.data.token);
localStorage.setItem(“user”, JSON.stringify(res.data.user));
setToken(res.data.token);
setUser(res.data.user);
} catch (err) {
setMessage(err.response?.data?.message || “Login failed”);
}
};

const handleLogout = () => {
localStorage.clear();
setToken(null);
setUser(null);
setProducts([]);
};

const addProduct = async (e) => {
e.preventDefault();
setMessage(“”);
try {
await axios.post(${API}/products, { name, price: Number(price) }, { headers });
setName(“”);
setPrice(“”);
fetchProducts();
} catch (err) {
setMessage(err.response?.data?.message || “Failed to add”);
}
};

const deleteProduct = async (id) => {
setMessage(“”);
try {
await axios.delete(${API}/products/${id}, { headers });
fetchProducts();
} catch (err) {
setMessage(err.response?.data?.message || “Failed to delete”);
}
};

if (!token || !user) {
return (
<div style={{ padding: “40px”, maxWidth: “350px”, fontFamily: “Arial” }}>
<h2>Login</h2>
<form onSubmit={handleLogin}>
<input
type=“email”
placeholder=“Email”
value={email}
onChange={(e) => setEmail(e.target.value)}
required
style={{ width: “100%“, padding: “8px”, marginBottom: “10px” }}
/>
<input
type=“password”
placeholder=“Password”
value={password}
onChange={(e) => setPassword(e.target.value)}
required
style={{ width: “100%“, padding: “8px”, marginBottom: “10px” }}
/>
<button type=“submit” style={{ padding: “8px 16px” }}>
Login
</button>
</form>
{message && <p style={{ color: “red” }}>{message}</p>}
</div>
);
}

return (
<div style={{ padding: “40px”, maxWidth: “600px”, fontFamily: “Arial” }}>
<div style={{ display: “flex”, justifyContent: “space-between”, alignItems: “center” }}>
<h2>
Welcome, {user.name}{“ “}
<span style={{ fontSize: “14px”, color: user.role === “admin” ? “green” : “gray” }}>
({user.role.toUpperCase()})
</span>
</h2>
<button onClick={handleLogout}>Logout</button>
</div>

   {user.role === "admin" && (
     <form onSubmit={addProduct} style={{ margin: "20px 0", display: "flex", gap: "10px" }}>
       <input
         placeholder="Product name"
         value={name}
         onChange={(e) => setName(e.target.value)}
         required
       />
       <input
         type="number"
         placeholder="Price"
         value={price}
         onChange={(e) => setPrice(e.target.value)}
         required
       />
       <button type="submit">Add Product</button>
     </form>
   )}
 
   {message && <p style={{ color: "red" }}>{message}</p>}
 
   <h3>Products</h3>
   {products.length === 0 ? (
     <p>No products yet.</p>
   ) : (
     products.map((p) => (
       <div
         key={p._id}
         style={{
           display: "flex",
           justifyContent: "space-between",
           padding: "10px",
           border: "1px solid #ddd",
           marginBottom: "8px",
         }}
       >
         <span>
           {p.name} — ₹{p.price}
         </span>
         {user.role === "admin" && (
           <button onClick={() => deleteProduct(p._id)} style={{ color: "red" }}>
             Delete
           </button>
         )}
       </div>
     ))
   )}
 </div>

);
}

export default App;