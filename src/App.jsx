import { useMemo, useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import {
  ShoppingBag, User, LogOut, Sparkles, Star, Plus, Minus, Trash2,
  Mail, Phone, MapPin, Search, X, Edit3, Eye
} from "lucide-react";
import { motion } from "framer-motion";

const products = [
  { id: 1, name: "Rose Élite", price: 45, category: "Women", description: "Soft rose perfume with elegant floral notes.", img: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=900" },
  { id: 2, name: "Amber Noir", price: 60, category: "Men", description: "Warm amber scent with a strong luxury feeling.", img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=900" },
  { id: 3, name: "Vanilla Dream", price: 38, category: "Luxury", description: "Sweet vanilla fragrance for daily elegance.", img: "https://images.unsplash.com/photo-1619994403073-2cec844b8e63?w=900" },
  { id: 4, name: "Royal Oud", price: 75, category: "Premium", description: "Deep oud scent made for premium occasions.", img: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=900" },
  { id: 5, name: "Soft Musk", price: 42, category: "Fresh", description: "Clean musk perfume with fresh smooth notes.", img: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=900" },
  { id: 6, name: "Golden Bloom", price: 55, category: "Women", description: "Golden floral fragrance with a modern touch.", img: "https://images.unsplash.com/photo-1617897903246-719242758050?w=900" },
];

const categories = ["All", "Women", "Men", "Luxury", "Premium", "Fresh"];

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("lux_user")) || null);
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem("lux_cart")) || []);
  const [orders, setOrders] = useState(JSON.parse(localStorage.getItem("lux_orders")) || []);

  const saveUser = (data) => {
    localStorage.setItem("lux_user", JSON.stringify(data));
    localStorage.setItem("lux_profile", JSON.stringify(data));
    setUser(data);
  };

  const logout = () => {
    localStorage.removeItem("lux_user");
    setUser(null);
  };

  const addToCart = (product) => {
    if (!user) {
      alert("Please create an account or login before shopping.");
      return;
    }

    const exists = cart.find((item) => item.id === product.id);
    const updated = exists
      ? cart.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item)
      : [...cart, { ...product, qty: 1 }];

    setCart(updated);
    localStorage.setItem("lux_cart", JSON.stringify(updated));
  };

  const placeOrder = () => {
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    const newOrder = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      items: cart,
      total,
      customer: user,
    };

    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem("lux_orders", JSON.stringify(updatedOrders));

    setCart([]);
    localStorage.setItem("lux_cart", JSON.stringify([]));
  };

  return (
    <Routes>
      <Route path="/" element={<Home user={user} cart={cart} logout={logout} addToCart={addToCart} />} />
      <Route path="/about" element={<About user={user} cart={cart} logout={logout} />} />
      <Route path="/services" element={<Services user={user} cart={cart} logout={logout} />} />
      <Route path="/contact" element={<Contact user={user} cart={cart} logout={logout} />} />
      <Route path="/login" element={<Login saveUser={saveUser} />} />
      <Route path="/signup" element={<Signup saveUser={saveUser} />} />
      <Route path="/cart" element={<Cart user={user} cart={cart} setCart={setCart} logout={logout} placeOrder={placeOrder} />} />
      <Route path="/profile" element={<Profile user={user} cart={cart} logout={logout} saveUser={saveUser} orders={orders} />} />
    </Routes>
  );
}

function Navbar({ user, cart, logout }) {
  return (
    <nav className="nav">
      <Link to="/" className="logo">
        <Sparkles size={22} />
        Luxora
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/cart">Cart ({cart?.reduce((s, i) => s + i.qty, 0) || 0})</Link>

        {user ? (
          <>
            <Link to="/profile">Profile</Link>
            <button onClick={logout} className="nav-btn">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link className="nav-btn" to="/signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}

function Home({ user, cart, logout, addToCart }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchSearch = product.name.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === "All" || product.category === category;
      return matchSearch && matchCategory;
    });
  }, [search, category]);

  return (
    <div>
      <Navbar user={user} cart={cart} logout={logout} />

      <section className="hero">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <p className="badge">Luxury Perfume Collection</p>
          <h1>Elegant Scents For A Beautiful Life</h1>
          <p className="hero-text">
            A modern ReactJS perfume store with login, profile, cart, product search,
            filters, responsive design, and order history.
          </p>

          <div className="hero-actions">
            <a href="#products" className="btn">Shop Now</a>
            {!user && <Link to="/signup" className="btn light">Create Account</Link>}
          </div>

          <div className="stats">
            <div><b>6+</b><span>Products</span></div>
            <div><b>4</b><span>Main Pages</span></div>
            <div><b>100%</b><span>Responsive</span></div>
          </div>
        </motion.div>
      </section>

      <section id="products" className="products-section">
        <div className="section-title">
          <p className="badge">Our Products</p>
          <h2>Best Selling Perfumes</h2>
        </div>

        <div className="tools-bar">
          <div className="search-box">
            <Search size={18} />
            <input
              placeholder="Search perfume..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="category-pills">
            {categories.map((cat) => (
              <button
                key={cat}
                className={category === cat ? "active" : ""}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="products-grid">
          {filteredProducts.map((product) => (
            <motion.div whileHover={{ y: -8 }} className="card" key={product.id}>
              <img src={product.img} alt={product.name} />
              <div className="card-body">
                <span>{product.category}</span>
                <h3>{product.name}</h3>
                <p className="small-desc">{product.description}</p>

                <div className="stars">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} />
                </div>

                <div className="price-row">
                  <b>${product.price}</b>
                  <div className="card-actions">
                    <button onClick={() => setSelectedProduct(product)}>
                      <Eye size={18} /> View
                    </button>
                    <button onClick={() => addToCart(product)}>
                      <ShoppingBag size={18} /> Add
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="empty-box">No perfumes found.</div>
        )}
      </section>

      <Footer />

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          close={() => setSelectedProduct(null)}
          addToCart={addToCart}
        />
      )}
    </div>
  );
}

function ProductModal({ product, close, addToCart }) {
  return (
    <div className="modal-overlay">
      <motion.div className="modal-card" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        <button className="close-btn" onClick={close}><X /></button>
        <img src={product.img} alt={product.name} />
        <div>
          <p className="badge">{product.category}</p>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <h2>${product.price}</h2>
          <button className="checkout" onClick={() => { addToCart(product); close(); }}>
            Add To Cart
          </button>
        </div>
      </motion.div>
    </div>
  );
}

function About({ user, cart, logout }) {
  return (
    <div>
      <Navbar user={user} cart={cart} logout={logout} />
      <section className="profile-box">
        <p className="badge">About Us</p>
        <h1>About Luxora</h1>
        <p>
          Luxora is a frontend ReactJS web application for a luxury perfume store.
          It solves a real-world shopping task by allowing users to browse products,
          create accounts, save profiles, and use a cart system.
        </p>
        <p>
          The application focuses on clean UI/UX, responsive design, simple navigation,
          and functional frontend behavior using React state and localStorage.
        </p>
      </section>
      <Footer />
    </div>
  );
}

function Services({ user, cart, logout }) {
  return (
    <div>
      <Navbar user={user} cart={cart} logout={logout} />
      <section className="profile-box">
        <p className="badge">Services</p>
        <h1>What We Offer</h1>
        <p><b>Product Browsing:</b> Users can explore luxury perfume products.</p>
        <p><b>Search & Filter:</b> Users can search products and filter by category.</p>
        <p><b>User Account:</b> Signup and login are handled using localStorage.</p>
        <p><b>Profile Management:</b> Users can view and edit their profile details.</p>
        <p><b>Shopping Cart:</b> Users can add, remove, update quantity, and checkout.</p>
        <p><b>Order History:</b> Completed orders are saved inside the profile page.</p>
      </section>
      <Footer />
    </div>
  );
}

function Contact({ user, cart, logout }) {
  const [sent, setSent] = useState(false);

  return (
    <div>
      <Navbar user={user} cart={cart} logout={logout} />
      <section className="profile-box">
        <p className="badge">Contact</p>
        <h1>Get In Touch</h1>

        <p><Mail size={18} /> <b>Email:</b> support@luxora-store.com</p>
        <p><Phone size={18} /> <b>Phone:</b> +961 70 000 000</p>
        <p><MapPin size={18} /> <b>Location:</b> Beirut, Lebanon</p>

        <form className="auth-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <input required placeholder="Your name" />
          <input required type="email" placeholder="Your email" />
          <input required placeholder="Your message" />
          <button>Send Message</button>
        </form>

        {sent && <p className="success-msg">Message sent successfully!</p>}
      </section>
      <Footer />
    </div>
  );
}

function Login({ saveUser }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const submit = (e) => {
    e.preventDefault();

    const profile = JSON.parse(localStorage.getItem("lux_profile"));

    if (!profile || profile.email !== email) {
      alert("Account not found. Please create an account first.");
      return;
    }

    saveUser(profile);
    navigate("/profile");
  };

  return (
    <AuthLayout title="Welcome Back" text="Login to continue shopping.">
      <form onSubmit={submit} className="auth-form">
        <input required type="email" placeholder="Email address" onChange={(e) => setEmail(e.target.value)} />
        <button>Login</button>
        <p>New here? <Link to="/signup">Create account</Link></p>
      </form>
    </AuthLayout>
  );
}

function Signup({ saveUser }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });

  const submit = (e) => {
    e.preventDefault();
    saveUser(form);
    navigate("/profile");
  };

  return (
    <AuthLayout title="Create Account" text="Your profile data will be saved.">
      <form onSubmit={submit} className="auth-form">
        <input required placeholder="Full name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input required type="email" placeholder="Email address" onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input required placeholder="Phone number" onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <input required placeholder="Address" onChange={(e) => setForm({ ...form, address: e.target.value })} />
        <button>Create Account</button>
        <p>Already have account? <Link to="/login">Login</Link></p>
      </form>
    </AuthLayout>
  );
}

function AuthLayout({ title, text, children }) {
  return (
    <div className="auth-page">
      <Link to="/" className="back-home">← Back Home</Link>
      <div className="auth-card">
        <div className="auth-icon"><User /></div>
        <h1>{title}</h1>
        <p>{text}</p>
        {children}
      </div>
    </div>
  );
}

function Profile({ user, cart, logout, saveUser, orders }) {
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(user || {});

  if (!user) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <h1>No Account</h1>
          <p>Please login or create account first.</p>
          <Link className="btn" to="/signup">Create Account</Link>
        </div>
      </div>
    );
  }

  const saveEdit = (e) => {
    e.preventDefault();
    saveUser(form);
    setEditing(false);
  };

  return (
    <div>
      <Navbar user={user} cart={cart} logout={logout} />

      <section className="profile-box">
        <div className="profile-head">
          <div>
            <p className="badge">My Account</p>
            <h1>My Profile</h1>
          </div>
          <button className="mini-btn" onClick={() => setEditing(!editing)}>
            <Edit3 size={16} /> Edit
          </button>
        </div>

        {!editing ? (
          <>
            <p><b>Name:</b> {user.name}</p>
            <p><b>Email:</b> {user.email}</p>
            <p><b>Phone:</b> {user.phone}</p>
            <p><b>Address:</b> {user.address}</p>
          </>
        ) : (
          <form className="auth-form" onSubmit={saveEdit}>
            <input value={form.name || ""} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input value={form.email || ""} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <input value={form.phone || ""} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <input value={form.address || ""} onChange={(e) => setForm({ ...form, address: e.target.value })} />
            <button>Save Changes</button>
          </form>
        )}

        <button onClick={() => { logout(); navigate("/"); }} className="danger">
          <LogOut size={18} /> Logout
        </button>
      </section>

      <section className="cart-box">
        <p className="badge">Order History</p>
        <h1>My Orders</h1>

        {orders.length === 0 ? (
          <p>No orders yet.</p>
        ) : (
          orders.map((order) => (
            <div className="order-card" key={order.id}>
              <b>Order #{order.id}</b>
              <p>{order.date}</p>
              <p><b>Total:</b> ${order.total}</p>
              <p><b>Items:</b> {order.items.map((i) => `${i.name} x${i.qty}`).join(", ")}</p>
            </div>
          ))
        )}
      </section>

      <Footer />
    </div>
  );
}

function Cart({ user, cart, setCart, logout, placeOrder }) {
  const navigate = useNavigate();

  const updateCart = (updated) => {
    setCart(updated);
    localStorage.setItem("lux_cart", JSON.stringify(updated));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (!user) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <h1>Login Required</h1>
          <p>You must create an account before shopping.</p>
          <Link className="btn" to="/signup">Create Account</Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar user={user} cart={cart} logout={logout} />

      <section className="cart-box">
        <p className="badge">Shopping Cart</p>
        <h1>Your Cart</h1>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.img} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>${item.price}</p>
              </div>

              <div className="qty">
                <button onClick={() =>
                  updateCart(cart.map((p) =>
                    p.id === item.id ? { ...p, qty: Math.max(1, p.qty - 1) } : p
                  ))
                }>
                  <Minus size={16} />
                </button>

                <b>{item.qty}</b>

                <button onClick={() =>
                  updateCart(cart.map((p) =>
                    p.id === item.id ? { ...p, qty: p.qty + 1 } : p
                  ))
                }>
                  <Plus size={16} />
                </button>
              </div>

              <button className="trash" onClick={() => updateCart(cart.filter((p) => p.id !== item.id))}>
                <Trash2 size={18} />
              </button>
            </div>
          ))
        )}

        <h2>Total: ${total}</h2>

        {cart.length > 0 && (
          <button
            className="checkout"
            onClick={() => {
              placeOrder();
              alert("Order placed successfully!");
              navigate("/profile");
            }}
          >
            Proceed Order
          </button>
        )}
      </section>

      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <h2>Luxora</h2>
        <p>Modern ReactJS perfume store project.</p>
      </div>
      <p>© 2026 Luxora. All rights reserved.</p>
    </footer>
  );
}

export default App;