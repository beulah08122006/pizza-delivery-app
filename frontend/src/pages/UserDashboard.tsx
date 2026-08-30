import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface Pizza {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  tag?: string;
  tagColor?: string;
  category: string;
  prepTime: string;
  isVeg: boolean;
  spiceLevel: number;
}

interface CartItem extends Pizza {
  quantity: number;
  size: string;
  toppings: string[];
  finalPrice: number;
}

const pizzas: Pizza[] = [
  { id: 1, name: "Margherita Classica", description: "San Marzano tomatoes, fresh mozzarella, hand-torn basil", price: 199, originalPrice: 249, rating: 4.8, reviews: 2341, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80", tag: "Best Seller", tagColor: "#f97316", category: "Classic", prepTime: "18 min", isVeg: true, spiceLevel: 1 },
  { id: 2, name: "Pepperoni Storm", description: "Double pepperoni, smoked mozzarella, oregano drizzle", price: 399, rating: 4.7, reviews: 1876, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80", tag: "🌶 Spicy", tagColor: "#ef4444", category: "Non-Veg", prepTime: "20 min", isVeg: false, spiceLevel: 3 },
  { id: 3, name: "Four Cheese Royal", description: "Mozzarella, gorgonzola, parmesan, ricotta on cream base", price: 499, rating: 4.6, reviews: 987, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80", tag: "Premium", tagColor: "#a78bfa", category: "Special", prepTime: "22 min", isVeg: true, spiceLevel: 1 },
  { id: 4, name: "BBQ Smokehouse", description: "Pulled chicken, BBQ sauce, caramelized onions, jalapeños", price: 449, originalPrice: 499, rating: 4.9, reviews: 3102, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80", tag: "🔥 Trending", tagColor: "#f97316", category: "Non-Veg", prepTime: "25 min", isVeg: false, spiceLevel: 2 },
  { id: 5, name: "Garden Harvest", description: "Roasted peppers, zucchini, olives, sun-dried tomatoes", price: 349, rating: 4.5, reviews: 654, image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&q=80", tag: "🌿 Vegan", tagColor: "#22c55e", category: "Veg", prepTime: "18 min", isVeg: true, spiceLevel: 1 },
  { id: 6, name: "Hawaiian Sunset", description: "Ham, pineapple, red onion, smoked mozzarella", price: 379, rating: 4.4, reviews: 1203, image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&q=80", category: "Non-Veg", prepTime: "20 min", isVeg: false, spiceLevel: 1 },
  { id: 7, name: "Truffle Mushroom", description: "Wild mushrooms, truffle oil, thyme, parmesan shavings", price: 549, rating: 4.8, reviews: 445, image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400&q=80", tag: "Chef's Pick", tagColor: "#f59e0b", category: "Special", prepTime: "28 min", isVeg: true, spiceLevel: 1 },
  { id: 8, name: "Diavola Inferno", description: "Nduja sausage, calabrian chili, honey drizzle", price: 429, rating: 4.7, reviews: 892, image: "https://images.unsplash.com/photo-1548369937-47519962c11a?w=400&q=80", tag: "🔥🔥 Extra Hot", tagColor: "#dc2626", category: "Non-Veg", prepTime: "22 min", isVeg: false, spiceLevel: 5 },
];

const categories = ["All", "Classic", "Non-Veg", "Veg", "Special"];
const offers = [
  { code: "FIRST50", desc: "50% off on first order", color: "#f97316" },
  { code: "PIZZA30", desc: "30% off above ₹800", color: "#a78bfa" },
  { code: "FREE delivery", desc: "On orders above ₹500", color: "#22c55e" },
];

const SIZES = [
  { label: "Small", multiplier: 0.85 },
  { label: "Medium", multiplier: 1 },
  { label: "Large", multiplier: 1.3 },
];

const TOPPINGS = [
  { label: "Extra Cheese", price: 30 },
  { label: "Olives", price: 30 },
  { label: "Jalapeños", price: 30 },
  { label: "Mushrooms", price: 30 },
  { label: "Corn", price: 20 },
  { label: "Onions", price: 20 },
];

const UserDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cartOpen, setCartOpen] = useState(false);
  const [addedId, setAddedId] = useState<number | null>(null);
  const [toast, setToast] = useState("");
  const userName = localStorage.getItem("userName") || "Foodie";

  const [modalPizza, setModalPizza] = useState<Pizza | null>(null);
  const [selectedSize, setSelectedSize] = useState("Medium");
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);

  // ✅ Toast notification after Stripe redirect
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const payment = params.get("payment");
    if (payment === "success") {
      setToast("🎉 Payment successful! Your pizza is on the way!");
      setCart([]); // clear cart after successful payment
      window.history.replaceState({}, "", "/dashboard");
    } else if (payment === "cancelled") {
      setToast("❌ Payment cancelled. Your cart is saved.");
      window.history.replaceState({}, "", "/dashboard");
    }
    if (payment) setTimeout(() => setToast(""), 5000);
  }, []);

  const openModal = (pizza: Pizza) => { setModalPizza(pizza); setSelectedSize("Medium"); setSelectedToppings([]); };
  const closeModal = () => { setModalPizza(null); setSelectedSize("Medium"); setSelectedToppings([]); };
  const toggleTopping = (label: string) => { setSelectedToppings((prev) => prev.includes(label) ? prev.filter((t) => t !== label) : [...prev, label]); };

  const getModalTotal = () => {
    if (!modalPizza) return 0;
    const sizeMultiplier = SIZES.find((s) => s.label === selectedSize)?.multiplier || 1;
    const toppingCost = selectedToppings.reduce((sum, t) => { const found = TOPPINGS.find((tp) => tp.label === t); return sum + (found?.price || 0); }, 0);
    return Math.round(modalPizza.price * sizeMultiplier) + toppingCost;
  };

  const addToCartFromModal = () => {
    if (!modalPizza) return;
    const finalPrice = getModalTotal();
    setCart((prev) => {
      const existing = prev.find((i) => i.id === modalPizza.id && i.size === selectedSize && JSON.stringify(i.toppings) === JSON.stringify(selectedToppings));
      if (existing) { return prev.map((i) => i.id === existing.id && i.size === existing.size ? { ...i, quantity: i.quantity + 1 } : i); }
      return [...prev, { ...modalPizza, quantity: 1, size: selectedSize, toppings: selectedToppings, finalPrice }];
    });
    setAddedId(modalPizza.id);
    setTimeout(() => setAddedId(null), 1000);
    closeModal();
    setCartOpen(true);
  };

  const updateQty = (index: number, delta: number) => {
    setCart((prev) => prev.map((i, idx) => idx === index ? { ...i, quantity: i.quantity + delta } : i).filter((i) => i.quantity > 0));
  };

  const cartTotal = cart.reduce((sum, i) => sum + i.finalPrice * i.quantity, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const filtered = pizzas.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) && (activeCategory === "All" || p.category === activeCategory));

  const handleCheckout = async () => {
    if (cart.length === 0) { alert("Your cart is empty"); return; }
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/payment/create-checkout-session`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: cartTotal >= 500 ? cartTotal : cartTotal + 49,
          items: cart.map((i) => ({ name: `${i.name} (${i.size})`, price: i.finalPrice, quantity: i.quantity })),
        }),
      });
      const data = await res.json();
      if (data.url) { window.location.href = data.url; }
      else { alert("Payment failed ❌"); }
    } catch { alert("Cannot reach payment server."); }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@700;900&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        .ud-root { min-height: 100vh; background: #faf7f4; font-family: 'Plus Jakarta Sans', sans-serif; color: #1a1008; }
        .ud-nav { position: sticky; top: 0; z-index: 100; background: rgba(250,247,244,0.92); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(249,115,22,0.1); padding: 0 32px; height: 68px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
        .nav-logo { display: flex; align-items: center; gap: 10px; font-family: 'Fraunces', serif; font-size: 22px; font-weight: 900; color: #1a1008; flex-shrink: 0; }
        .nav-logo span { color: #f97316; }
        .nav-search { flex: 1; max-width: 420px; position: relative; }
        .nav-search input { width: 100%; padding: 10px 16px 10px 42px; border-radius: 50px; border: 1.5px solid rgba(0,0,0,0.08); background: #fff; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; color: #1a1008; outline: none; transition: all 0.2s; box-shadow: 0 2px 8px rgba(0,0,0,0.04); }
        .nav-search input:focus { border-color: #f97316; box-shadow: 0 0 0 3px rgba(249,115,22,0.1); }
        .nav-search input::placeholder { color: rgba(26,16,8,0.3); }
        .search-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); font-size: 16px; opacity: 0.4; pointer-events: none; }
        .nav-right { display: flex; align-items: center; gap: 12px; }
        .nav-greeting { font-size: 13px; color: rgba(26,16,8,0.5); font-weight: 500; white-space: nowrap; }
        .cart-btn { position: relative; display: flex; align-items: center; gap: 8px; padding: 9px 18px; border-radius: 50px; background: #f97316; color: #fff; border: none; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s ease; white-space: nowrap; box-shadow: 0 4px 14px rgba(249,115,22,0.4); }
        .cart-btn:hover { background: #ea580c; transform: translateY(-1px); box-shadow: 0 8px 20px rgba(249,115,22,0.5); }
        .cart-badge { position: absolute; top: -6px; right: -6px; width: 20px; height: 20px; background: #1a1008; border-radius: 50%; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center; border: 2px solid #faf7f4; animation: pop 0.3s ease; }
        @keyframes pop { 0%{transform:scale(0)} 70%{transform:scale(1.3)} 100%{transform:scale(1)} }
        .logout-btn { padding: 9px 16px; border-radius: 50px; border: 1.5px solid rgba(0,0,0,0.1); background: transparent; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13px; font-weight: 600; color: rgba(26,16,8,0.6); cursor: pointer; transition: all 0.2s; }
        .logout-btn:hover { border-color: #ef4444; color: #ef4444; }

        /* ── Toast ── */
        .toast { position: fixed; top: 80px; left: 50%; transform: translateX(-50%); padding: 14px 28px; border-radius: 50px; font-size: 14px; font-weight: 700; z-index: 999; box-shadow: 0 8px 32px rgba(0,0,0,0.2); white-space: nowrap; animation: toastIn 0.3s cubic-bezier(0.16,1,0.3,1); pointer-events: none; }
        .toast.success { background: #22c55e; color: #fff; }
        .toast.cancelled { background: #ef4444; color: #fff; }
        @keyframes toastIn { from{opacity:0;transform:translateX(-50%) translateY(-16px)} to{opacity:1;transform:translateX(-50%) translateY(0)} }

        .ud-hero { background: linear-gradient(135deg,#1a1008 0%,#2d1a0a 50%,#1a1008 100%); padding: 48px 32px; position: relative; overflow: hidden; }
        .ud-hero::before { content:''; position:absolute; inset:0; background: radial-gradient(ellipse 60% 80% at 80% 50%,rgba(249,115,22,0.2) 0%,transparent 60%), radial-gradient(ellipse 40% 60% at 20% 80%,rgba(167,139,250,0.1) 0%,transparent 50%); }
        .hero-inner { max-width:1200px; margin:0 auto; display:grid; grid-template-columns:1fr auto; gap:32px; align-items:center; position:relative; z-index:1; }
        .hero-title { font-family:'Fraunces',serif; font-size:clamp(32px,4vw,52px); font-weight:900; color:#fff; line-height:1.1; margin-bottom:12px; }
        .hero-title span { color:#f97316; }
        .hero-sub { font-size:15px; color:rgba(255,255,255,0.5); margin-bottom:28px; max-width:400px; }
        .hero-stats { display:flex; gap:28px; }
        .hero-stat-num { font-family:'Fraunces',serif; font-size:26px; font-weight:700; color:#f97316; }
        .hero-stat-label { font-size:11px; color:rgba(255,255,255,0.35); text-transform:uppercase; letter-spacing:0.08em; margin-top:2px; }
        .hero-pizza-img { width:200px; height:200px; border-radius:50%; object-fit:cover; border:4px solid rgba(249,115,22,0.3); box-shadow:0 0 60px rgba(249,115,22,0.3); animation:float 4s ease-in-out infinite; display:none; }
        @media(min-width:700px){.hero-pizza-img{display:block;}}
        @keyframes float{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-12px) rotate(3deg)}}
        .offers-strip { background:#fff; border-bottom:1px solid rgba(0,0,0,0.06); padding:12px 32px; display:flex; gap:12px; overflow-x:auto; scrollbar-width:none; }
        .offers-strip::-webkit-scrollbar{display:none;}
        .offer-pill { display:flex; align-items:center; gap:8px; padding:7px 14px; border-radius:50px; white-space:nowrap; font-size:13px; font-weight:600; flex-shrink:0; border:1.5px dashed; cursor:pointer; transition:transform 0.15s; }
        .offer-pill:hover{transform:scale(1.03);}
        .ud-body { max-width:1200px; margin:0 auto; padding:32px; display:grid; grid-template-columns:1fr; gap:32px; }
        .cat-tabs { display:flex; gap:8px; overflow-x:auto; scrollbar-width:none; padding-bottom:4px; }
        .cat-tabs::-webkit-scrollbar{display:none;}
        .cat-tab { padding:8px 20px; border-radius:50px; border:1.5px solid rgba(0,0,0,0.1); background:#fff; font-family:'Plus Jakarta Sans',sans-serif; font-size:13px; font-weight:600; color:rgba(26,16,8,0.5); cursor:pointer; transition:all 0.2s; white-space:nowrap; box-shadow:0 2px 6px rgba(0,0,0,0.04); }
        .cat-tab:hover{border-color:#f97316;color:#f97316;}
        .cat-tab.active{background:#f97316;border-color:#f97316;color:#fff;box-shadow:0 4px 12px rgba(249,115,22,0.3);}
        .section-head{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:20px;}
        .section-title{font-family:'Fraunces',serif;font-size:24px;font-weight:700;color:#1a1008;}
        .section-count{font-size:13px;color:rgba(26,16,8,0.4);font-weight:500;}
        .pizza-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:20px;}
        .pizza-card{background:#fff;border-radius:20px;overflow:hidden;border:1px solid rgba(0,0,0,0.06);transition:all 0.3s ease;box-shadow:0 2px 12px rgba(0,0,0,0.05);animation:cardIn 0.4s ease both;cursor:pointer;}
        .pizza-card:hover{transform:translateY(-6px);box-shadow:0 20px 40px rgba(0,0,0,0.1);border-color:rgba(249,115,22,0.2);}
        @keyframes cardIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        .card-img-wrap{position:relative;height:180px;overflow:hidden;background:#f5f0eb;}
        .card-img-wrap img{width:100%;height:100%;object-fit:cover;transition:transform 0.5s ease;}
        .pizza-card:hover .card-img-wrap img{transform:scale(1.08);}
        .card-tag{position:absolute;top:12px;left:12px;padding:4px 10px;border-radius:50px;font-size:11px;font-weight:700;color:#fff;}
        .card-veg{position:absolute;top:12px;right:12px;width:22px;height:22px;border-radius:4px;border:2px solid;display:flex;align-items:center;justify-content:center;font-size:10px;background:white;font-weight:700;}
        .card-discount{position:absolute;bottom:12px;right:12px;background:#ef4444;color:white;font-size:11px;font-weight:700;padding:3px 8px;border-radius:6px;}
        .card-body{padding:16px;}
        .card-name{font-family:'Fraunces',serif;font-size:17px;font-weight:700;color:#1a1008;margin-bottom:5px;}
        .card-desc{font-size:12px;color:rgba(26,16,8,0.5);line-height:1.5;margin-bottom:12px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}
        .card-meta{display:flex;align-items:center;gap:12px;margin-bottom:14px;font-size:12px;color:rgba(26,16,8,0.45);}
        .card-rating{display:flex;align-items:center;gap:4px;font-weight:600;color:#f59e0b;}
        .spice-dots{display:flex;gap:3px;}
        .spice-dot{width:6px;height:6px;border-radius:50%;background:#e5e5e5;}
        .spice-dot.active{background:#ef4444;}
        .card-footer{display:flex;align-items:center;justify-content:space-between;}
        .card-price{display:flex;align-items:baseline;gap:6px;}
        .price-current{font-family:'Fraunces',serif;font-size:20px;font-weight:700;color:#1a1008;}
        .price-original{font-size:13px;color:rgba(26,16,8,0.3);text-decoration:line-through;}
        .add-btn{display:flex;align-items:center;gap:6px;padding:9px 18px;border-radius:50px;border:none;background:#f97316;color:#fff;font-family:'Plus Jakarta Sans',sans-serif;font-size:13px;font-weight:700;cursor:pointer;transition:all 0.2s ease;box-shadow:0 4px 12px rgba(249,115,22,0.3);}
        .add-btn:hover{background:#ea580c;transform:scale(1.05);box-shadow:0 6px 16px rgba(249,115,22,0.45);}
        .add-btn.added{background:#22c55e;box-shadow:0 4px 12px rgba(34,197,94,0.3);}
        .cart-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.4);z-index:200;backdrop-filter:blur(4px);animation:fadeIn 0.2s ease;}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        .cart-sidebar{position:fixed;top:0;right:0;bottom:0;width:380px;max-width:95vw;background:#faf7f4;z-index:201;display:flex;flex-direction:column;animation:slideInRight 0.3s cubic-bezier(0.16,1,0.3,1);box-shadow:-20px 0 60px rgba(0,0,0,0.15);}
        @keyframes slideInRight{from{transform:translateX(100%)}to{transform:translateX(0)}}
        .cart-head{padding:24px;border-bottom:1px solid rgba(0,0,0,0.08);display:flex;align-items:center;justify-content:space-between;}
        .cart-title{font-family:'Fraunces',serif;font-size:22px;font-weight:700;}
        .cart-close{width:36px;height:36px;border-radius:50%;border:1.5px solid rgba(0,0,0,0.1);background:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:18px;transition:all 0.2s;}
        .cart-close:hover{background:#fee2e2;border-color:#ef4444;}
        .cart-items{flex:1;overflow-y:auto;padding:20px 24px;display:flex;flex-direction:column;gap:14px;}
        .cart-item{display:flex;gap:12px;align-items:center;background:#fff;border-radius:14px;padding:12px;border:1px solid rgba(0,0,0,0.06);}
        .cart-item-img{width:56px;height:56px;border-radius:10px;object-fit:cover;flex-shrink:0;}
        .cart-item-info{flex:1;min-width:0;}
        .cart-item-name{font-weight:700;font-size:13px;color:#1a1008;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:2px;}
        .cart-item-meta{font-size:11px;color:rgba(26,16,8,0.4);margin-bottom:3px;}
        .cart-item-price{font-size:13px;color:#f97316;font-weight:600;}
        .qty-controls{display:flex;align-items:center;gap:8px;background:#f5f0eb;border-radius:50px;padding:4px 8px;}
        .qty-btn{width:24px;height:24px;border-radius:50%;border:none;background:#f97316;color:#fff;font-size:14px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;line-height:1;transition:background 0.15s;}
        .qty-btn:hover{background:#ea580c;}
        .qty-num{font-size:14px;font-weight:700;min-width:16px;text-align:center;}
        .cart-empty{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;color:rgba(26,16,8,0.35);gap:12px;font-size:14px;}
        .cart-foot{padding:20px 24px;border-top:1px solid rgba(0,0,0,0.08);background:#fff;}
        .cart-row{display:flex;justify-content:space-between;font-size:14px;color:rgba(26,16,8,0.5);margin-bottom:8px;}
        .cart-total-row{display:flex;justify-content:space-between;font-family:'Fraunces',serif;font-size:20px;font-weight:700;color:#1a1008;margin-bottom:16px;}
        .free-hint{font-size:12px;color:#f97316;background:rgba(249,115,22,0.08);padding:6px 10px;border-radius:8px;text-align:center;margin-bottom:10px;}
        .checkout-btn{width:100%;padding:15px;border-radius:14px;border:none;background:linear-gradient(135deg,#f97316,#ea580c);color:#fff;font-family:'Plus Jakarta Sans',sans-serif;font-size:16px;font-weight:700;cursor:pointer;transition:all 0.25s;box-shadow:0 8px 24px rgba(249,115,22,0.35);}
        .checkout-btn:hover{transform:translateY(-2px);box-shadow:0 12px 32px rgba(249,115,22,0.5);}
        .no-results{text-align:center;padding:60px 20px;color:rgba(26,16,8,0.35);grid-column:1/-1;}
        .modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.55);z-index:300;backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px;animation:fadeIn 0.2s ease;}
        .modal-box{background:#fff;border-radius:24px;width:100%;max-width:520px;max-height:90vh;overflow-y:auto;animation:modalIn 0.3s cubic-bezier(0.16,1,0.3,1);box-shadow:0 32px 80px rgba(0,0,0,0.25);}
        @keyframes modalIn{from{opacity:0;transform:scale(0.92) translateY(20px)}to{opacity:1;transform:scale(1) translateY(0)}}
        .modal-img{width:100%;height:220px;object-fit:cover;border-radius:24px 24px 0 0;}
        .modal-body{padding:24px;}
        .modal-header{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:6px;}
        .modal-name{font-family:'Fraunces',serif;font-size:24px;font-weight:900;color:#1a1008;}
        .modal-close{width:36px;height:36px;border-radius:50%;border:1.5px solid rgba(0,0,0,0.1);background:#f5f5f5;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:18px;flex-shrink:0;transition:all 0.2s;}
        .modal-close:hover{background:#fee2e2;border-color:#ef4444;}
        .modal-desc{font-size:13px;color:rgba(26,16,8,0.5);line-height:1.6;margin-bottom:20px;}
        .modal-section-title{font-size:13px;font-weight:700;color:#1a1008;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:12px;}
        .size-options{display:flex;gap:10px;margin-bottom:20px;}
        .size-btn{flex:1;padding:10px 0;border-radius:12px;border:2px solid rgba(0,0,0,0.1);background:#f9f9f9;font-family:'Plus Jakarta Sans',sans-serif;font-size:13px;font-weight:600;color:rgba(26,16,8,0.5);cursor:pointer;transition:all 0.2s;text-align:center;}
        .size-btn:hover{border-color:#f97316;color:#f97316;}
        .size-btn.active{background:#fff7ed;border-color:#f97316;color:#f97316;}
        .size-price{font-size:11px;color:rgba(26,16,8,0.35);display:block;margin-top:2px;}
        .topping-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:24px;}
        .topping-btn{display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:10px;border:1.5px solid rgba(0,0,0,0.08);background:#f9f9f9;font-family:'Plus Jakarta Sans',sans-serif;font-size:13px;font-weight:500;color:rgba(26,16,8,0.6);cursor:pointer;transition:all 0.2s;text-align:left;}
        .topping-btn:hover{border-color:#f97316;}
        .topping-btn.active{background:#fff7ed;border-color:#f97316;color:#f97316;font-weight:600;}
        .topping-check{width:16px;height:16px;border-radius:4px;border:2px solid rgba(0,0,0,0.15);background:#fff;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:10px;transition:all 0.15s;}
        .topping-btn.active .topping-check{background:#f97316;border-color:#f97316;color:#fff;}
        .modal-footer{display:flex;align-items:center;justify-content:space-between;padding-top:16px;border-top:1px solid rgba(0,0,0,0.06);}
        .modal-total{font-family:'Fraunces',serif;font-size:24px;font-weight:900;color:#1a1008;}
        .modal-total span{font-size:13px;font-family:'Plus Jakarta Sans',sans-serif;color:rgba(26,16,8,0.4);font-weight:400;margin-left:4px;}
        .modal-add-btn{padding:12px 28px;border-radius:50px;border:none;background:linear-gradient(135deg,#f97316,#ea580c);color:#fff;font-family:'Plus Jakarta Sans',sans-serif;font-size:15px;font-weight:700;cursor:pointer;box-shadow:0 6px 20px rgba(249,115,22,0.4);transition:all 0.2s;}
        .modal-add-btn:hover{transform:translateY(-2px);box-shadow:0 10px 28px rgba(249,115,22,0.55);}

        /* ── Footer ── */
        .ud-footer{background:#1a1008;color:rgba(255,255,255,0.7);padding:48px 32px 28px;margin-top:48px;font-family:'Plus Jakarta Sans',sans-serif;}
        .footer-inner{max-width:1200px;margin:0 auto;display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:40px;padding-bottom:36px;border-bottom:1px solid rgba(255,255,255,0.08);}
        .footer-brand-logo{font-family:'Fraunces',serif;font-size:24px;font-weight:900;color:#fff;margin-bottom:12px;}
        .footer-brand-logo span{color:#f97316;}
        .footer-brand-desc{font-size:13px;color:rgba(255,255,255,0.4);line-height:1.7;margin-bottom:20px;max-width:240px;}
        .footer-contact-item{display:flex;align-items:center;gap:10px;padding:10px 14px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.08);border-radius:10px;margin-bottom:8px;transition:all 0.2s;text-decoration:none;cursor:pointer;}
        .footer-contact-item:hover{background:rgba(249,115,22,0.12);border-color:rgba(249,115,22,0.3);}
        .footer-contact-icon{width:32px;height:32px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0;}
        .footer-contact-label{font-size:10px;color:rgba(255,255,255,0.35);text-transform:uppercase;letter-spacing:0.08em;margin-bottom:2px;}
        .footer-contact-value{font-size:13px;font-weight:600;color:#fff;}
        .footer-col-title{font-size:12px;font-weight:700;color:rgba(255,255,255,0.3);text-transform:uppercase;letter-spacing:0.1em;margin-bottom:16px;}
        .footer-link{display:block;font-size:13px;color:rgba(255,255,255,0.5);text-decoration:none;margin-bottom:10px;transition:color 0.2s;cursor:pointer;}
        .footer-link:hover{color:#f97316;}
        .footer-bottom{max-width:1200px;margin:0 auto;padding-top:24px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;}
        .footer-copy{font-size:12px;color:rgba(255,255,255,0.25);}
        .footer-badge{padding:4px 10px;border-radius:6px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.08);font-size:11px;color:rgba(255,255,255,0.35);}
        .social-btn{width:32px;height:32px;border-radius:8px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center;font-size:14px;cursor:pointer;transition:all 0.2s;text-decoration:none;}
        .social-btn:hover{background:rgba(249,115,22,0.2);border-color:rgba(249,115,22,0.4);}
        .hours-row{display:flex;justify-content:space-between;margin-bottom:8px;font-size:13px;color:rgba(255,255,255,0.5);}
        .hours-open{color:#4ade80;font-weight:600;}
        .delivery-zone{background:rgba(249,115,22,0.1);border:1px solid rgba(249,115,22,0.25);border-radius:8px;padding:10px 12px;margin-top:4px;}
        .delivery-zone-title{font-size:11px;color:#f97316;font-weight:700;margin-bottom:4px;}
        .delivery-zone-text{font-size:12px;color:rgba(255,255,255,0.5);}

        @media(max-width:768px){.footer-inner{grid-template-columns:1fr 1fr;gap:28px;}}
        @media(max-width:600px){
          .ud-nav{padding:0 16px;}.ud-hero{padding:32px 16px;}.ud-body{padding:20px 16px;}
          .offers-strip{padding:10px 16px;}.hero-stats{gap:16px;}.nav-greeting{display:none;}
          .size-options{flex-direction:column;}.topping-grid{grid-template-columns:1fr;}
          .footer-inner{grid-template-columns:1fr;}.ud-footer{padding:36px 16px 20px;}
          .toast{font-size:12px;padding:12px 20px;white-space:normal;text-align:center;width:90%;}
        }
      `}</style>

      <div className="ud-root">

        {/* ✅ Toast Notification */}
        {toast && (
          <div className={`toast ${toast.includes("🎉") ? "success" : "cancelled"}`}>
            {toast}
          </div>
        )}

        {/* Navbar */}
        <nav className="ud-nav">
          <div className="nav-logo">🍕 Pizza<span>HQ</span></div>
          <div className="nav-search">
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="Search pizzas, toppings..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="nav-right">
            <span className="nav-greeting">Hey, {userName} 👋</span>
            <button className="cart-btn" onClick={() => setCartOpen(true)}>
              🛒 Cart {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
            <button className="logout-btn" onClick={() => { localStorage.clear(); navigate("/"); }}>Logout</button>
          </div>
        </nav>

        {/* Hero */}
        <div className="ud-hero">
          <div className="hero-inner">
            <div>
              <h1 className="hero-title">Craving something<br /><span>incredible?</span></h1>
              <p className="hero-sub">Fresh from our wood-fired oven to your door in 30 minutes or less. Over 8 artisan recipes crafted with love.</p>
              <div className="hero-stats">
                <div><div className="hero-stat-num">30 min</div><div className="hero-stat-label">Avg Delivery</div></div>
                <div><div className="hero-stat-num">4.8★</div><div className="hero-stat-label">Rating</div></div>
                <div><div className="hero-stat-num">8+</div><div className="hero-stat-label">Recipes</div></div>
              </div>
            </div>
            <img className="hero-pizza-img" src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80" alt="Pizza" />
          </div>
        </div>

        {/* Offers */}
        <div className="offers-strip">
          {offers.map((o, i) => (
            <div key={i} className="offer-pill" style={{ borderColor: o.color, color: o.color, background: o.color + "12" }}>
              🏷️ <strong>{o.code}</strong> — {o.desc}
            </div>
          ))}
        </div>

        {/* Body */}
        <div className="ud-body">
          <div className="cat-tabs">
            {categories.map((cat) => (
              <button key={cat} className={`cat-tab ${activeCategory === cat ? "active" : ""}`} onClick={() => setActiveCategory(cat)}>
                {cat === "All" && "🍕 "}{cat === "Classic" && "⭐ "}{cat === "Non-Veg" && "🍗 "}{cat === "Veg" && "🌿 "}{cat === "Special" && "👨‍🍳 "}{cat}
              </button>
            ))}
          </div>
          <div>
            <div className="section-head">
              <h2 className="section-title">{activeCategory === "All" ? "All Pizzas" : activeCategory}</h2>
              <span className="section-count">{filtered.length} items</span>
            </div>
            <div className="pizza-grid">
              {filtered.length === 0 ? (
                <div className="no-results"><div style={{ fontSize: 48, marginBottom: 12 }}>🍕</div><div>No pizzas found for "{search}"</div></div>
              ) : filtered.map((pizza, i) => {
                const inCart = cart.some((c) => c.id === pizza.id);
                const discount = pizza.originalPrice ? Math.round((1 - pizza.price / pizza.originalPrice) * 100) : null;
                return (
                  <div key={pizza.id} className="pizza-card" style={{ animationDelay: `${i * 0.05}s` }} onClick={() => openModal(pizza)}>
                    <div className="card-img-wrap">
                      <img src={pizza.image} alt={pizza.name} />
                      {pizza.tag && <div className="card-tag" style={{ background: pizza.tagColor }}>{pizza.tag}</div>}
                      <div className="card-veg" style={{ borderColor: pizza.isVeg ? "#22c55e" : "#ef4444", color: pizza.isVeg ? "#22c55e" : "#ef4444" }}>{pizza.isVeg ? "V" : "N"}</div>
                      {discount && <div className="card-discount">{discount}% OFF</div>}
                    </div>
                    <div className="card-body">
                      <div className="card-name">{pizza.name}</div>
                      <div className="card-desc">{pizza.description}</div>
                      <div className="card-meta">
                        <span className="card-rating">★ {pizza.rating}<span style={{ color: "rgba(26,16,8,0.35)", fontWeight: 400 }}> ({pizza.reviews.toLocaleString()})</span></span>
                        <span>⏱ {pizza.prepTime}</span>
                        <div className="spice-dots">{[1,2,3,4,5].map((n) => <div key={n} className={`spice-dot ${n <= pizza.spiceLevel ? "active" : ""}`} />)}</div>
                      </div>
                      <div className="card-footer">
                        <div className="card-price">
                          <span className="price-current">₹{pizza.price}</span>
                          {pizza.originalPrice && <span className="price-original">₹{pizza.originalPrice}</span>}
                        </div>
                        <button className={`add-btn ${addedId === pizza.id ? "added" : ""}`} onClick={(e) => { e.stopPropagation(); openModal(pizza); }}>
                          {addedId === pizza.id ? "✓ Added" : inCart ? "Customize" : "+ Add"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Pizza Customization Modal */}
        {modalPizza && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
              <img className="modal-img" src={modalPizza.image} alt={modalPizza.name} />
              <div className="modal-body">
                <div className="modal-header">
                  <div>
                    <div className="modal-name">{modalPizza.name}</div>
                    {modalPizza.tag && <span style={{ display: "inline-block", marginTop: 4, padding: "3px 10px", borderRadius: 50, background: modalPizza.tagColor, color: "#fff", fontSize: 11, fontWeight: 700 }}>{modalPizza.tag}</span>}
                  </div>
                  <button className="modal-close" onClick={closeModal}>×</button>
                </div>
                <p className="modal-desc">{modalPizza.description}</p>
                <div className="modal-section-title">Choose Size</div>
                <div className="size-options">
                  {SIZES.map((s) => (
                    <button key={s.label} className={`size-btn ${selectedSize === s.label ? "active" : ""}`} onClick={() => setSelectedSize(s.label)}>
                      {s.label}<span className="size-price">₹{Math.round(modalPizza.price * s.multiplier)}</span>
                    </button>
                  ))}
                </div>
                <div className="modal-section-title">Extra Toppings <span style={{ fontWeight: 400, textTransform: "none", fontSize: 12, color: "rgba(26,16,8,0.4)", letterSpacing: 0 }}>(+₹20–30 each)</span></div>
                <div className="topping-grid">
                  {TOPPINGS.map((t) => (
                    <button key={t.label} className={`topping-btn ${selectedToppings.includes(t.label) ? "active" : ""}`} onClick={() => toggleTopping(t.label)}>
                      <span className="topping-check">{selectedToppings.includes(t.label) ? "✓" : ""}</span>
                      {t.label}
                      <span style={{ marginLeft: "auto", fontSize: 11, color: "inherit", opacity: 0.6 }}>+₹{t.price}</span>
                    </button>
                  ))}
                </div>
                <div className="modal-footer">
                  <div className="modal-total">₹{getModalTotal()}<span>total</span></div>
                  <button className="modal-add-btn" onClick={addToCartFromModal}>Add to Cart 🛒</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Cart Sidebar */}
        {cartOpen && (
          <>
            <div className="cart-overlay" onClick={() => setCartOpen(false)} />
            <div className="cart-sidebar">
              <div className="cart-head">
                <div className="cart-title">
                  🛒 Your Cart
                  {cartCount > 0 && <span style={{ marginLeft: 8, fontSize: 13, background: "#f97316", color: "white", borderRadius: 50, padding: "2px 10px" }}>{cartCount}</span>}
                </div>
                <button className="cart-close" onClick={() => setCartOpen(false)}>×</button>
              </div>
              {cart.length === 0 ? (
                <div className="cart-empty">
                  <span style={{ fontSize: 52 }}>🍕</span>
                  <span style={{ fontWeight: 600, fontSize: 16 }}>Cart is empty</span>
                  <span>Click any pizza to customize!</span>
                </div>
              ) : (
                <>
                  <div className="cart-items">
                    {cart.map((item, idx) => (
                      <div key={idx} className="cart-item">
                        <img className="cart-item-img" src={item.image} alt={item.name} />
                        <div className="cart-item-info">
                          <div className="cart-item-name">{item.name}</div>
                          <div className="cart-item-meta">{item.size}{item.toppings.length > 0 && ` · ${item.toppings.join(", ")}`}</div>
                          <div className="cart-item-price">₹{item.finalPrice * item.quantity}</div>
                        </div>
                        <div className="qty-controls">
                          <button className="qty-btn" onClick={() => updateQty(idx, -1)}>−</button>
                          <span className="qty-num">{item.quantity}</span>
                          <button className="qty-btn" onClick={() => updateQty(idx, 1)}>+</button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="cart-foot">
                    <div className="cart-row"><span>Subtotal</span><span>₹{cartTotal}</span></div>
                    <div className="cart-row"><span>Delivery</span><span style={{ color: "#22c55e", fontWeight: 600 }}>{cartTotal >= 500 ? "FREE 🎉" : "₹49"}</span></div>
                    {cartTotal < 500 && <div className="free-hint">Add ₹{500 - cartTotal} more for FREE delivery!</div>}
                    <div className="cart-total-row"><span>Total</span><span>₹{cartTotal >= 500 ? cartTotal : cartTotal + 49}</span></div>
                    <button className="checkout-btn" onClick={handleCheckout}>Proceed to Payment 🍕</button>
                  </div>
                </>
              )}
            </div>
          </>
        )}

        {/* Footer */}
        <footer className="ud-footer">
          <div className="footer-inner">
            <div>
              <div className="footer-brand-logo">🍕 Pizza<span>HQ</span></div>
              <p className="footer-brand-desc">Authentic wood-fired pizzas delivered hot to your door. Made fresh, delivered fast — happiness guaranteed.</p>
              <a className="footer-contact-item" href="tel:+918800001234">
                <div className="footer-contact-icon" style={{ background: "rgba(249,115,22,0.15)" }}>📞</div>
                <div><div className="footer-contact-label">Call us</div><div className="footer-contact-value">+91 88000 01234</div></div>
              </a>
              <a className="footer-contact-item" href="mailto:support@pizzahq.in">
                <div className="footer-contact-icon" style={{ background: "rgba(167,139,250,0.15)" }}>✉️</div>
                <div><div className="footer-contact-label">Email us</div><div className="footer-contact-value">support@pizzahq.in</div></div>
              </a>
              <a className="footer-contact-item" href="https://wa.me/918800001234" target="_blank" rel="noreferrer">
                <div className="footer-contact-icon" style={{ background: "rgba(34,197,94,0.15)" }}>💬</div>
                <div><div className="footer-contact-label">WhatsApp</div><div className="footer-contact-value">Chat with us</div></div>
              </a>
            </div>
            <div>
              <div className="footer-col-title">Quick Links</div>
              <span className="footer-link">🍕 Our Menu</span>
              <span className="footer-link">📦 Track Order</span>
              <span className="footer-link">⭐ Offers & Deals</span>
              <span className="footer-link">🎁 Loyalty Rewards</span>
              <span className="footer-link">🔁 Reorder</span>
            </div>
            <div>
              <div className="footer-col-title">Support</div>
              <span className="footer-link">❓ FAQ</span>
              <span className="footer-link">🔄 Refund Policy</span>
              <span className="footer-link">📋 Terms of Service</span>
              <span className="footer-link">🔒 Privacy Policy</span>
              <span className="footer-link">📍 Delivery Areas</span>
            </div>
            <div>
              <div className="footer-col-title">Hours</div>
              <div className="hours-row"><span>Mon – Fri</span><span className="hours-open">11am – 11pm</span></div>
              <div className="hours-row"><span>Saturday</span><span className="hours-open">10am – 12am</span></div>
              <div className="hours-row"><span>Sunday</span><span className="hours-open">10am – 11pm</span></div>
              <div className="delivery-zone">
                <div className="delivery-zone-title">📍 Delivery Zone</div>
                <div className="delivery-zone-text">Chennai & surrounding areas within 10 km radius</div>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="footer-copy">© 2025 PizzaHQ · Made with 🍕 & ❤️ in Chennai</div>
            <div style={{ display: "flex", gap: 8 }}>
              <span className="footer-badge">🔒 Secure Payments</span>
              <span className="footer-badge">⚡ 30 min delivery</span>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <a className="social-btn" href="#">📷</a>
              <a className="social-btn" href="#">👥</a>
              <a className="social-btn" href="#">🐦</a>
            </div>
          </div>
        </footer>

      </div>
    </>
  );
};

export default UserDashboard;