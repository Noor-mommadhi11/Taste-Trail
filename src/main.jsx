import React, {
  useContext,
  useEffect,
  useMemo,
  useState,
  createContext,
} from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useNavigate,
  useParams,
  useLocation,
} from "react-router-dom";
import { motion } from "framer-motion";
import { Toaster, toast } from "react-hot-toast";
import {
  ChefHat,
  Search,
  Heart,
  Clock3,
  Star,
  ShoppingBasket,
  Compass,
  BookHeart,
  UserRound,
  Menu,
  X,
  Plus,
  Minus,
  ArrowRight,
  Check,
  Flame,
  Utensils,
  Filter,
  ChevronDown,
  MapPin,
  CalendarDays,
  Send,
  Trash2,
  Sun,
  Moon,
  ShoppingBag,
  Truck,
  PackageCheck,
  CircleDot,
  Lock,
  ShieldCheck,
  Phone,
  LayoutDashboard,
  ChefHat as ChefIcon,
} from "lucide-react";
import "./styles/global.css";
import "./styles/responsive.css";
import { recipes, categories, chefs, offers } from "./data/recipes";
import { AppProvider, useApp } from "./context/AppContext";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import RecipeCard from "./components/recipes/RecipeCard";
import CategoryCard from "./components/recipes/CategoryCard";
import SearchBar from "./components/common/SearchBar";
import SectionTitle from "./components/common/SectionTitle";
import EmptyState from "./components/common/EmptyState";

const galleryItems = [
  {
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80",
    recipeId: 15,
  },
  {
    img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=500&q=80",
    recipeId: 7,
  },
  {
    img: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=500&q=80",
    recipeId: 10,
  },
  {
    img: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=500&q=80",
    recipeId: 12,
  },
  {
    img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=500&q=80",
    recipeId: 11,
  },
  {
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80",
    recipeId: 16,
  },
  {
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80",
    recipeId: 8,
  },
  {
    img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=500&q=80",
    recipeId: 14,
  },
  {
    img: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=500&q=80",
    recipeId: 9,
  },
  {
    img: "https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=500&q=80",
    recipeId: 6,
  },
];
function Home() {
  const nav = useNavigate();
  return (
    <div>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow orange">
            <Flame size={15} /> Fresh recipes every day
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Good food.
            <br />
            <span>Good mood.</span>
            <br />
            Good memories.
          </motion.h1>
          <p>
            Discover colourful recipes, plan your meals, build your grocery list
            and cook with confidence.
          </p>
          <div className="hero-buttons">
            <button className="btn primary" onClick={() => nav("/recipes")}>
              Explore recipes <ArrowRight size={17} />
            </button>
            <button className="btn light" onClick={() => nav("/planner")}>
              Plan my meals
            </button>
          </div>
          <div className="hero-trust">
            <div>
              <b>2,500+</b>
              <small>tested recipes</small>
            </div>
            <div>
              <b>48K</b>
              <small>home cooks</small>
            </div>
            <div>
              <b>4.9</b>
              <small>community rating</small>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="blob blob1"></div>
          <div className="blob blob2"></div>
          <motion.div
            className="hero-food"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <img src="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85" />
            <div className="food-card">
              <span>Today's pick</span>
              <b>
                Spicy Chicken
                <br />
                Momos
              </b>
              <div>
                <Star size={14} fill="currentColor" /> 4.9{" "}
                <small>• 35 min</small>
              </div>
            </div>
          </motion.div>
          <div className="floating-card float-a">
            <span>🔥</span>
            <div>
              <b>12 day streak</b>
              <small>Keep cooking!</small>
            </div>
          </div>
          <div className="floating-card float-b">
            <span>🥕</span>
            <div>
              <b>Fresh ingredients</b>
              <small>Smart grocery list</small>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <SectionTitle
          kicker="Tasty inspiration"
          title="A little taste of what's cooking"
        />
        <div className="gallery-grid">
          {galleryItems.map((g, i) => (
            <div
              className={`gallery-item g${(i % 5) + 1}`}
              key={i}
              onClick={() => nav(`/recipe/${g.recipeId}`)}
            >
              <img src={g.img} loading="lazy" />
            </div>
          ))}
        </div>
      </section>
      <section className="section">
        <SectionTitle
          kicker="Explore by mood"
          title="What are you craving today?"
        />
        <div className="category-grid">
          {categories.slice(0, 6).map((c) => (
            <CategoryCard key={c.id} category={c} />
          ))}
        </div>
      </section>
      <section className="section cream">
        <SectionTitle
          kicker="Trending now"
          title="Recipes everyone is cooking"
          action={
            <button className="text-btn" onClick={() => nav("/recipes")}>
              See all <ArrowRight size={15} />
            </button>
          }
        />
        <div className="recipe-grid">
          {recipes.slice(0, 14).map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      </section>
      <section className="chef-banner">
        <div>
          <span className="eyebrow white">Cook with confidence</span>
          <h2>
            Your kitchen.
            <br />
            Your little restaurant.
          </h2>
          <p>
            Save favourites, follow step-by-step recipes and become the chef
            your family asks for.
          </p>
          <button className="btn white-btn" onClick={() => nav("/login")}>
            Create free account <ArrowRight size={16} />
          </button>
        </div>
        <div className="chef-art">
          👩‍🍳
          <span>
            Made with
            <br />
            love ❤️
          </span>
        </div>
      </section>
    </div>
  );
}

function Recipes() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("Popular");
  const filtered = useMemo(
    () =>
      recipes
        .filter(
          (r) =>
            (cat === "All" || r.category === cat) &&
            `${r.name} ${r.category} ${r.tags.join(" ")}`
              .toLowerCase()
              .includes(query.toLowerCase()),
        )
        .sort((a, b) =>
          sort === "Rating"
            ? b.rating - a.rating
            : sort === "Quick"
              ? a.time - b.time
              : b.popular - a.popular,
        ),
    [query, cat, sort],
  );
  return (
    <main className="page">
      <div className="page-head">
        <div>
          <span className="eyebrow orange">Recipe library</span>
          <h1>Find something delicious.</h1>
          <p>From quick weekday dinners to weekend showstoppers.</p>
        </div>
      </div>
      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Search chicken, pasta, biryani..."
      />
      <div className="recipe-toolbar">
        <div className="chips">
          <button
            className={cat === "All" ? "chip active" : "chip"}
            onClick={() => setCat("All")}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              className={cat === c.name ? "chip active" : "chip"}
              onClick={() => setCat(c.name)}
            >
              {c.emoji} {c.name}
            </button>
          ))}
        </div>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option>Popular</option>
          <option>Rating</option>
          <option>Quick</option>
        </select>
      </div>
      <div className="recipe-grid">
        {filtered.map((r) => (
          <RecipeCard key={r.id} recipe={r} />
        ))}
      </div>
      {!filtered.length && (
        <EmptyState
          title="No recipes found"
          text="Try another ingredient or category."
        />
      )}
    </main>
  );
}

function RecipeDetails() {
  const { id } = useParams();
  const recipe = recipes.find((r) => r.id === Number(id)) || recipes[0];
  const {
    saved,
    toggleSaved,
    grocery,
    setGrocery,
    placeOrder,
    customerInfo,
    setCustomerInfo,
    user,
    itemAvailability,
  } = useApp();
  const [servings, setServings] = useState(2);
  const [step, setStep] = useState(0);
  const savedNow = saved.includes(recipe.id);
  const nav = useNavigate();
  const location = useLocation();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [form, setForm] = useState({
    name: customerInfo?.name || user?.name || "",
    phone: customerInfo?.phone || "",
    address: customerInfo?.address || "",
  });
  const soldOut = itemAvailability[recipe.id] === false;
  useEffect(() => {
    if (user && location.state?.autoOrder) setCheckoutOpen(true);
  }, [user]);
  const addGrocery = () => {
    const newItems = [
      ...grocery,
      ...recipe.ingredients.filter((x) => !grocery.includes(x)),
    ];
    setGrocery(newItems);
    toast.success("Ingredients added to grocery list");
  };
  const handleOrderClick = () => {
    if (!user) {
      toast.error("Please sign in to place an order");
      nav("/login", {
        state: { from: `/recipe/${recipe.id}`, autoOrder: true },
      });
      return;
    }
    setCheckoutOpen(true);
  };
  const confirmOrder = () => {
    if (!form.name || !form.phone || !form.address)
      return toast.error("Please fill name, phone and address");
    const order = placeOrder(recipe, servings, form);
    setCustomerInfo(form);
    toast.success(`Order placed! ₹${order.price} • cooking now 🍳`);
    setCheckoutOpen(false);
    nav("/orders");
  };
  return (
    <main className="page detail-page">
      <NavLink to="/recipes" className="back-link">
        ← Back to recipes
      </NavLink>
      <div className="detail-top">
        <div className="detail-image">
          <img src={recipe.image} />
          <button className="save-big" onClick={() => toggleSaved(recipe.id)}>
            {savedNow ? <Heart fill="currentColor" /> : <Heart />}
          </button>
        </div>
        <div className="detail-info">
          <span className="tag orange-bg">{recipe.category}</span>
          <h1>{recipe.name}</h1>
          <p>{recipe.description}</p>
          <div className="rating-line">
            <Star fill="currentColor" /> <b>{recipe.rating}</b>
            <span>({recipe.reviews} reviews)</span>
            <span>•</span>
            <Clock3 /> {recipe.time} min
          </div>
          <div className="author">
            <div className="chef-avatar">{recipe.chef[0]}</div>
            <div>
              <small>Recipe by</small>
              <b>{recipe.chef}</b>
            </div>
          </div>
          <div className="detail-actions">
            {soldOut ? (
              <button className="btn light" disabled>
                Currently unavailable
              </button>
            ) : (
              <button className="btn order-btn" onClick={handleOrderClick}>
                <ShoppingBag size={17} /> Order this dish
              </button>
            )}
            <button className="btn primary" onClick={addGrocery}>
              <ShoppingBasket size={17} /> Add ingredients
            </button>
            <button
              className="btn light"
              onClick={() => toast.success("Recipe shared!")}
            >
              <Send size={17} /> Share
            </button>
          </div>
        </div>
      </div>
      {checkoutOpen && (
        <div className="section-card checkout-card">
          <div className="card-heading">
            <h2>Delivery details</h2>
            <button className="icon-btn" onClick={() => setCheckoutOpen(false)}>
              <X size={18} />
            </button>
          </div>
          <div className="checkout-grid">
            <label>
              Full name
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
              />
            </label>
            <label>
              Phone number
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="98765 43210"
              />
            </label>
            <label className="full-row">
              Delivery address
              <textarea
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="House no, street, city, pincode"
                rows={2}
              />
            </label>
          </div>
          <div className="checkout-summary">
            <span>
              {recipe.name} × {servings} servings
            </span>
            <b>₹{Math.round((recipe.time * 3 + 180) * (servings / 2))}</b>
          </div>
          <button className="btn order-btn full" onClick={confirmOrder}>
            <MapPin size={16} /> Confirm order
          </button>
        </div>
      )}
      <div className="detail-content">
        <section>
          <div className="section-card">
            <div className="card-heading">
              <h2>Ingredients</h2>
              <div className="servings">
                <button onClick={() => setServings(Math.max(1, servings - 1))}>
                  <Minus size={14} />
                </button>
                <b>{servings} servings</b>
                <button onClick={() => setServings(servings + 1)}>
                  <Plus size={14} />
                </button>
              </div>
            </div>
            <ul className="ingredients">
              {recipe.ingredients.map((x, i) => (
                <li key={i}>
                  <span>
                    {Math.round(((recipe.amounts[i] * servings) / 2) * 10) / 10}
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="section-card">
            <div className="card-heading">
              <h2>Let's cook</h2>
              <span className="muted">
                Step {step + 1} of {recipe.steps.length}
              </span>
            </div>
            <div className="step-progress">
              <i
                style={{
                  width: `${((step + 1) / recipe.steps.length) * 100}%`,
                }}
              />
            </div>
            <div className="cooking-step">
              <span className="step-no">
                {String(step + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{recipe.steps[step]}</h3>
                <p>
                  Take your time and taste as you go. Small adjustments make a
                  big difference.
                </p>
              </div>
            </div>
            <div className="step-actions">
              <button
                className="btn light"
                disabled={step === 0}
                onClick={() => setStep(step - 1)}
              >
                Previous
              </button>
              <button
                className="btn primary"
                onClick={() =>
                  step < recipe.steps.length - 1
                    ? setStep(step + 1)
                    : toast.success("🎉 Recipe completed!")
                }
              >
                {step < recipe.steps.length - 1 ? "Next step" : "Finish recipe"}{" "}
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </section>
        <aside>
          <div className="nutrition section-card">
            <h3>Nutrition / serving</h3>
            <div className="nutrition-grid">
              {Object.entries(recipe.nutrition).map(([k, v]) => (
                <div key={k}>
                  <b>{v}</b>
                  <small>{k}</small>
                </div>
              ))}
            </div>
          </div>
          <div className="tip-card">
            <span>💡</span>
            <div>
              <b>Chef's tip</b>
              <p>{recipe.tip}</p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

function Grocery() {
  const { grocery, setGrocery } = useApp();
  const [item, setItem] = useState("");
  const add = () => {
    if (item.trim()) {
      setGrocery([...grocery, item.trim()]);
      setItem("");
    }
  };
  return (
    <main className="page narrow">
      <div className="page-head">
        <div>
          <span className="eyebrow orange">Shopping companion</span>
          <h1>Your grocery basket.</h1>
          <p>Everything you need, all in one colourful list.</p>
        </div>
      </div>
      <div className="grocery-layout">
        <section className="section-card">
          <div className="add-item">
            <input
              value={item}
              onChange={(e) => setItem(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && add()}
              placeholder="Add milk, tomatoes..."
            />
            <button className="btn primary" onClick={add}>
              <Plus size={16} /> Add
            </button>
          </div>
          <div className="grocery-list">
            {grocery.map((x, i) => (
              <div className="grocery-item" key={`${x}-${i}`}>
                <button
                  onClick={() => setGrocery(grocery.filter((_, j) => j !== i))}
                >
                  <Check size={15} />
                </button>
                <span>{x}</span>
                <Trash2
                  size={16}
                  onClick={() => setGrocery(grocery.filter((_, j) => j !== i))}
                />
              </div>
            ))}
          </div>
          {!grocery.length && (
            <EmptyState
              title="Your basket is empty"
              text="Open a recipe and add its ingredients here."
            />
          )}
        </section>
        <aside className="grocery-side">
          <div>
            <ShoppingBasket size={28} />
            <h3>Smart shopping</h3>
            <p>
              Keep your ingredients together and tick them off while shopping.
            </p>
          </div>
          <div className="offer">
            <span>WEEKEND DEAL</span>
            <b>Save 15%</b>
            <small>on fresh vegetables</small>
          </div>
        </aside>
      </div>
    </main>
  );
}

function Planner() {
  const [selected, setSelected] = useState({
    Mon: 1,
    Tue: 2,
    Wed: 5,
    Thu: 4,
    Fri: 3,
    Sat: 6,
    Sun: 1,
  });
  return (
    <main className="page">
      <PageTitle
        kicker="Weekly planner"
        title="Plan once. Cook all week."
        text="Build a delicious week without the daily 'what should I make?' question."
      />
      <div className="planner">
        <div className="week-head">
          {Object.keys(selected).map((d) => (
            <div key={d}>
              {d}
              <small>
                {d === "Sat" || d === "Sun" ? "Weekend" : "Weekday"}
              </small>
            </div>
          ))}
        </div>
        <div className="meal-row">
          {Object.entries(selected).map(([day, id]) => {
            let r = recipes.find((x) => x.id === id);
            return (
              <div className="day-card" key={day}>
                <img src={r.image} />
                <span>{day}</span>
                <b>{r.name}</b>
                <small>{r.time} min</small>
                <select
                  value={id}
                  onChange={(e) =>
                    setSelected({ ...selected, [day]: Number(e.target.value) })
                  }
                >
                  {recipes.map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.name}
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>
      </div>
      <div className="planner-bottom">
        <div>
          <CalendarDays />
          <div>
            <b>7 meals planned</b>
            <small>You're set for the week.</small>
          </div>
        </div>
        <button
          className="btn primary"
          onClick={() => toast.success("Meal plan saved!")}
        >
          Save meal plan <Check size={16} />
        </button>
      </div>
    </main>
  );
}
function PageTitle({ kicker, title, text }) {
  return (
    <div className="page-head">
      <div>
        <span className="eyebrow orange">{kicker}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </div>
  );
}

function Favorites() {
  const { saved } = useApp();
  const list = recipes.filter((r) => saved.includes(r.id));
  return (
    <main className="page">
      <PageTitle
        kicker="Saved recipes"
        title="Your delicious collection."
        text="Recipes you never want to lose."
      />
      <div className="recipe-grid">
        {list.map((r) => (
          <RecipeCard recipe={r} key={r.id} />
        ))}
      </div>
      {!list.length && (
        <EmptyState
          title="No saved recipes yet"
          text="Tap the heart on any recipe to save it here."
        />
      )}
    </main>
  );
}

const orderStages = ["Placed", "Preparing", "Out for delivery", "Delivered"];
function OrderCard({ order, onCancel }) {
  const idx = order.statusIndex || 0;
  const icons = [
    <CircleDot size={15} />,
    <Flame size={15} />,
    <Truck size={15} />,
    <PackageCheck size={15} />,
  ];
  return (
    <div className="order-card">
      <div className="order-top">
        <img src={order.image} />
        <div className="order-info">
          <b>{order.name}</b>
          <small>
            {order.servings} servings • ₹{order.price}
          </small>
          {order.address && (
            <small className="muted">
              <MapPin size={11} /> {order.address}
            </small>
          )}
          <small className="muted">
            {new Date(order.placedAt).toLocaleString()}
          </small>
        </div>
        <span className={`status-badge s${idx}`}>{orderStages[idx]}</span>
      </div>
      <div className="order-tracker">
        {orderStages.map((s, i) => (
          <div key={s} className={i <= idx ? "track-step done" : "track-step"}>
            <span>{icons[i]}</span>
            <small>{s}</small>
          </div>
        ))}
      </div>
      {idx < 3 && (
        <button
          className="text-btn cancel-order"
          onClick={() => onCancel(order.orderId)}
        >
          <Trash2 size={14} /> Cancel order
        </button>
      )}
    </div>
  );
}
function Orders() {
  const { orders, cancelOrder } = useApp();
  const nav = useNavigate();
  return (
    <main className="page narrow">
      <PageTitle
        kicker="Order tracking"
        title="Your orders."
        text="Everything you've ordered and how it's coming along."
      />
      {orders.length ? (
        <div className="orders-list">
          {orders.map((o) => (
            <OrderCard key={o.orderId} order={o} onCancel={cancelOrder} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No orders yet"
          text="Open any recipe and tap 'Order this dish' to place your first order."
        />
      )}
      {!orders.length && (
        <div style={{ textAlign: "center", marginTop: 16 }}>
          <button className="btn primary" onClick={() => nav("/recipes")}>
            Browse recipes <ArrowRight size={15} />
          </button>
        </div>
      )}
    </main>
  );
}

function AdminGate({ onEnter }) {
  const [code, setCode] = useState("");
  return (
    <main className="auth">
      <div className="auth-card">
        <div className="auth-logo">
          <ShieldCheck /> Admin<span> Access</span>
        </div>
        <h1>Restaurant admin</h1>
        <p>Enter the admin passcode to view and manage all customer orders.</p>
        <label>
          Passcode
          <input
            type="password"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter passcode"
            onKeyDown={(e) => e.key === "Enter" && onEnter(code)}
          />
        </label>
        <button className="btn primary full" onClick={() => onEnter(code)}>
          Enter dashboard <ArrowRight size={16} />
        </button>
        <small>Demo passcode: admin123</small>
      </div>
    </main>
  );
}
function Admin() {
  const {
    orders,
    updateOrderStatus,
    cancelOrder,
    itemAvailability,
    toggleItemAvailability,
  } = useApp();
  const [authed, setAuthed] = useState(false);
  const [tab, setTab] = useState("orders");
  const [filter, setFilter] = useState("All");
  const tryEnter = (code) => {
    if (code === "admin123") {
      setAuthed(true);
    } else toast.error("Incorrect passcode");
  };
  if (!authed) return <AdminGate onEnter={tryEnter} />;
  const revenue = orders.reduce((s, o) => s + o.price, 0);
  const pending = orders.filter((o) => o.statusIndex < 3).length;
  const delivered = orders.filter((o) => o.statusIndex === 3).length;
  const filtered =
    filter === "All"
      ? orders
      : orders.filter((o) => orderStages[o.statusIndex] === filter);
  return (
    <main className="page">
      <div className="page-head">
        <div>
          <span className="eyebrow orange">
            <LayoutDashboard size={14} /> Admin dashboard
          </span>
          <h1>{tab === "orders" ? "All customer orders." : "Menu items."}</h1>
          <p>
            {tab === "orders"
              ? "Track every order, its delivery address, and move it through the kitchen."
              : "Monitor every dish on the menu, its sales and availability."}
          </p>
        </div>
      </div>
      <div className="admin-stats">
        <div className="stat-card">
          <b>{orders.length}</b>
          <small>Total orders</small>
        </div>
        <div className="stat-card">
          <b>{pending}</b>
          <small>In progress</small>
        </div>
        <div className="stat-card">
          <b>{delivered}</b>
          <small>Delivered</small>
        </div>
        <div className="stat-card">
          <b>₹{revenue}</b>
          <small>Total revenue</small>
        </div>
      </div>
      <div className="chips admin-tabs">
        <button
          className={tab === "orders" ? "chip active" : "chip"}
          onClick={() => setTab("orders")}
        >
          Orders
        </button>
        <button
          className={tab === "items" ? "chip active" : "chip"}
          onClick={() => setTab("items")}
        >
          Items ({recipes.length})
        </button>
      </div>
      {tab === "orders" ? (
        <>
          <div className="chips">
            {["All", ...orderStages].map((s) => (
              <button
                key={s}
                className={filter === s ? "chip active" : "chip"}
                onClick={() => setFilter(s)}
              >
                {s}
              </button>
            ))}
          </div>
          {filtered.length ? (
            <div className="orders-list">
              {filtered.map((o) => (
                <div className="order-card admin-row" key={o.orderId}>
                  <div className="order-top">
                    <img src={o.image} />
                    <div className="order-info">
                      <b>{o.name}</b>
                      <small>
                        {o.servings} servings • ₹{o.price}
                      </small>
                    </div>
                    <span className={`status-badge s${o.statusIndex}`}>
                      {orderStages[o.statusIndex]}
                    </span>
                  </div>
                  <div className="admin-customer">
                    <span>
                      <UserRound size={13} /> {o.customerName}
                    </span>
                    <span>
                      <Phone size={13} /> {o.customerPhone || "—"}
                    </span>
                    <span>
                      <MapPin size={13} /> {o.address || "No address given"}
                    </span>
                  </div>
                  <div className="admin-actions">
                    {o.statusIndex < 3 && (
                      <button
                        className="btn light"
                        onClick={() =>
                          updateOrderStatus(o.orderId, o.statusIndex + 1)
                        }
                      >
                        Advance to "{orderStages[o.statusIndex + 1]}"
                      </button>
                    )}
                    <button
                      className="text-btn cancel-order"
                      onClick={() => cancelOrder(o.orderId)}
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No orders here"
              text="Nothing matches this filter yet."
            />
          )}
        </>
      ) : (
        <div className="orders-list">
          {recipes.map((r) => {
            const itemOrders = orders.filter((o) => o.recipeId === r.id);
            const itemRevenue = itemOrders.reduce((s, o) => s + o.price, 0);
            const unavailable = itemAvailability[r.id] === false;
            return (
              <div className="order-card admin-row" key={r.id}>
                <div className="order-top">
                  <img src={r.image} />
                  <div className="order-info">
                    <b>{r.name}</b>
                    <small>
                      {r.category} • {r.time} min •{" "}
                      <Star size={11} fill="currentColor" /> {r.rating}
                    </small>
                  </div>
                  <span
                    className={
                      unavailable ? "status-badge s0" : "status-badge s3"
                    }
                  >
                    {unavailable ? "Sold out" : "Available"}
                  </span>
                </div>
                <div className="admin-customer">
                  <span>
                    <ShoppingBag size={13} /> {itemOrders.length} orders placed
                  </span>
                  <span>₹{itemRevenue} revenue</span>
                </div>
                <div className="admin-actions">
                  <button
                    className="btn light"
                    onClick={() => toggleItemAvailability(r.id)}
                  >
                    {unavailable ? "Mark available" : "Mark sold out"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}

function Login() {
  const { setUser } = useApp();
  const nav = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const goNext = () =>
    nav(location.state?.from || "/profile", { state: location.state });
  return (
    <main className="auth">
      <div className="auth-card">
        <div className="auth-logo">
          <ChefHat /> Taste<span>Trail</span>
        </div>
        <h1>Welcome back 👋</h1>
        <p>
          {location.state?.autoOrder
            ? "Sign in to continue placing your order."
            : "Sign in to save recipes, plan meals and track your orders."}
        </p>
        <label>
          Email address
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </label>
        <button
          className="btn primary full"
          onClick={() => {
            if (!email || !password)
              return toast.error("Please fill both fields");
            setUser({ name: email.split("@")[0], email });
            toast.success("Welcome back to TasteTrail!");
            goNext();
          }}
        >
          Sign in <ArrowRight size={16} />
        </button>
        <small>Demo account — no backend needed.</small>
        <div className="auth-switch">
          New here?{" "}
          <NavLink to="/register" state={location.state}>
            Create an account
          </NavLink>
        </div>
      </div>
    </main>
  );
}

function Register() {
  const { setUser } = useApp();
  const nav = useNavigate();
  const location = useLocation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const goNext = () =>
    nav(location.state?.from || "/profile", { state: location.state });
  return (
    <main className="auth">
      <div className="auth-card">
        <div className="auth-logo">
          <ChefHat /> Taste<span>Trail</span>
        </div>
        <h1>Join TasteTrail 🎉</h1>
        <p>
          Create your free account and start cooking, planning and ordering.
        </p>
        <label>
          Your name
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Noor"
          />
        </label>
        <label>
          Email address
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a password"
          />
        </label>
        <label>
          Confirm password
          <input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Re-enter password"
          />
        </label>
        <button
          className="btn primary full"
          onClick={() => {
            if (!name || !email || !password)
              return toast.error("Please fill every field");
            if (password !== confirm)
              return toast.error("Passwords don't match");
            setUser({ name, email });
            toast.success("Account created! Welcome to TasteTrail.");
            goNext();
          }}
        >
          Create account <ArrowRight size={16} />
        </button>
        <small>Demo account — no backend needed.</small>
        <div className="auth-switch">
          Already have an account?{" "}
          <NavLink to="/login" state={location.state}>
            Sign in
          </NavLink>
        </div>
      </div>
    </main>
  );
}

function Profile() {
  const { user, setUser, saved } = useApp();
  const nav = useNavigate();
  return (
    <main className="page">
      <div className="profile-head">
        <div className="profile-avatar">
          {user ? user.name[0].toUpperCase() : "G"}
        </div>
        <div>
          <span className="eyebrow orange">Home chef profile</span>
          <h1>{user?.name || "Guest Chef"}</h1>
          <p>{user?.email || "Sign in to personalize your kitchen."}</p>
        </div>
        {user && (
          <button
            className="btn light"
            onClick={() => {
              setUser(null);
              nav("/");
            }}
          >
            Log out
          </button>
        )}
      </div>
      <div className="profile-stats">
        <div>
          <b>{saved.length}</b>
          <span>Saved recipes</span>
        </div>
        <div>
          <b>12</b>
          <span>Day streak</span>
        </div>
        <div>
          <b>28</b>
          <span>Recipes cooked</span>
        </div>
        <div>
          <b>4.9</b>
          <span>Chef rating</span>
        </div>
      </div>
    </main>
  );
}

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/recipe/:id" element={<RecipeDetails />} />
        <Route path="/grocery" element={<Grocery />} />
        <Route path="/planner" element={<Planner />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
      <Toaster position="top-right" />
    </>
  );
}
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AppProvider>
      <App />
    </AppProvider>
  </BrowserRouter>,
);
