import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Menu, X, ShoppingBag, Plus, Minus, Check, CheckCircle2,
  CreditCard, Loader2, ChevronRight, Filter, Shirt, Package,
  Crown, Heart, Gem, Zap, Baby, Sparkles
} from 'lucide-react';

/* ---------------------------------------------------------
   69 LABS — mock catalog
   Note: gender is 'men' | 'women' | 'kids' | 'unisex'.
   'unisex' items show under both Men and Women, never under Kids.
--------------------------------------------------------- */

const GENDERS = ['Men', 'Women', 'Kids'];
const CATEGORIES = ['T-Shirts', 'Bottom Wear', 'Caps & Headwear', 'Undergarments', 'Accessories', 'Shoes'];

const CATEGORY_ICON = {
  'T-Shirts': Shirt,
  'Bottom Wear': Package,
  'Caps & Headwear': Crown,
  'Undergarments': Heart,
  'Accessories': Gem,
  'Shoes': Zap,
};

const PRODUCTS = [
  { id: 1, name: "Deadpool & Wolverine Distressed Acid-Wash Oversized Tee", category: "T-Shirts", gender: "unisex", price: 1499, tag: "Viral" },
  { id: 2, name: "Batman \u2018Dark Knight\u2019 Minimalist Outline Heavyweight Hoodie", category: "T-Shirts", gender: "unisex", price: 2299, tag: "New" },
  { id: 3, name: "Blue Lock \u2018Egoist\u2019 Striker Jersey No. 11", category: "T-Shirts", gender: "unisex", price: 1799, tag: "Viral" },
  { id: 4, name: "Jujutsu Kaisen \u2018Gojo Void\u2019 Streetwear Tee", category: "T-Shirts", gender: "unisex", price: 1349, tag: "Viral" },
  { id: 5, name: "Demon Slayer \u2018Hinokami\u2019 Oversized Tee", category: "T-Shirts", gender: "unisex", price: 1399 },
  { id: 6, name: "Minimal Typography Boxy Tee", category: "T-Shirts", gender: "unisex", price: 999, customizable: true },
  { id: 7, name: "Relaxed Fit Utility Cargo Pants", category: "Bottom Wear", gender: "men", price: 2199 },
  { id: 8, name: "Muted Olive Utility Joggers", category: "Bottom Wear", gender: "men", price: 1699 },
  { id: 9, name: "Distressed Denim Loose Jeans", category: "Bottom Wear", gender: "men", price: 2499 },
  { id: 10, name: "Heavy Multi-Pocket Tactical Cargos", category: "Bottom Wear", gender: "men", price: 2799 },
  { id: 11, name: "Relaxed Lounge Pajama Set", category: "Bottom Wear", gender: "unisex", price: 1199 },
  { id: 12, name: "Cropped Utility Cargo Pants", category: "Bottom Wear", gender: "women", price: 1899 },
  { id: 13, name: "Distressed Vintage Wash Dad Cap", category: "Caps & Headwear", gender: "unisex", price: 799 },
  { id: 14, name: "Structural Minimalist Snapback", category: "Caps & Headwear", gender: "unisex", price: 899 },
  { id: 15, name: "Ribbed Street Beanie", category: "Caps & Headwear", gender: "unisex", price: 599 },
  { id: 16, name: "Combed Cotton Basic Crew Pack (3-Pack)", category: "Undergarments", gender: "men", price: 999 },
  { id: 17, name: "Athletic Compression Boxer Briefs", category: "Undergarments", gender: "men", price: 749 },
  { id: 18, name: "Industrial Buckle Utility Belt", category: "Accessories", gender: "unisex", price: 1099 },
  { id: 19, name: "Geometric Frame Sunglasses", category: "Accessories", gender: "unisex", price: 1299 },
  { id: 20, name: "Minimalist Steel Watch", category: "Accessories", gender: "unisex", price: 3499 },
  { id: 21, name: "Retro High-Top Court Trainers", category: "Shoes", gender: "unisex", price: 6999, tag: "Icon" },
  { id: 22, name: "Three-Stripe Classic Runner", category: "Shoes", gender: "unisex", price: 5499 },
  { id: 23, name: "One8 Edition Performance Runner", category: "Shoes", gender: "unisex", price: 4799 },
  { id: 24, name: "Retro Low-Top Skate Sneaker", category: "Shoes", gender: "unisex", price: 3999 },
  { id: 25, name: "Chunky Platform Runner", category: "Shoes", gender: "women", price: 4299 },
  { id: 26, name: "High-Top Utility Trainer", category: "Shoes", gender: "unisex", price: 4599 },
  { id: 27, name: "Graphic Anime Crop Top \u2018Void\u2019", category: "T-Shirts", gender: "women", price: 999, tag: "Viral" },
  { id: 28, name: "Handblock Print Modern Kurti", category: "T-Shirts", gender: "women", price: 1599 },
  { id: 29, name: "Women's Premium Cotton Innerwear Set", category: "Undergarments", gender: "women", price: 899 },
  { id: 30, name: "Solid Contour Streetwear Bikini Set", category: "Undergarments", gender: "women", price: 1099 },
  { id: 31, name: "Mini Superhero Graphic Tee", category: "T-Shirts", gender: "kids", price: 699 },
  { id: 32, name: "Youth Anime Print Mini Tee", category: "T-Shirts", gender: "kids", price: 649 },
  { id: 33, name: "Tiny Utility Joggers", category: "Bottom Wear", gender: "kids", price: 899 },
  { id: 34, name: "Youth Snapback Cap", category: "Caps & Headwear", gender: "kids", price: 499 },
  { id: 35, name: "Kids Basic Cotton Innerwear Pack", category: "Undergarments", gender: "kids", price: 399 },
  { id: 36, name: "Kids Canvas Sneakers", category: "Shoes", gender: "kids", price: 1999 },
];

const SIZES = ['S', 'M', 'L', 'XL'];

const formatINR = (n) => '\u20B9' + n.toLocaleString('en-IN');

// Deterministic pseudo-random gradient angle/hue-ish pick per product, so
// each card looks distinct but stable across re-renders.
const VISUAL_THEMES = [
  ['#EDE8DC', '#D8D0BC'],
  ['#E3DFD2', '#C9C3AE'],
  ['#DCD6C6', '#B9B294'],
  ['#E8E2D3', '#CFC7AE'],
];

function ProductVisual({ product, customText, big }) {
  const Icon = CATEGORY_ICON[product.category] || Sparkles;
  const theme = VISUAL_THEMES[product.id % VISUAL_THEMES.length];
  return (
    <div
      className={"relative w-full overflow-hidden flex items-center justify-center " + (big ? "aspect-[4/5]" : "aspect-[4/5] rounded-xl")}
      style={{ background: `linear-gradient(155deg, ${theme[0]}, ${theme[1]})` }}
    >
      <Icon strokeWidth={1} className={big ? "w-24 h-24 text-ink opacity-25" : "w-14 h-14 text-ink opacity-20"} />
      {product.tag && (
        <span className="absolute top-3 left-3 bg-ink text-cream text-[10px] font-bold tracking-widest uppercase px-2 py-1 rounded-full">
          {product.tag}
        </span>
      )}
      {customText ? (
        <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 text-center">
          <span className="inline-block max-w-full break-words font-black uppercase tracking-tight text-ink/80 leading-none"
            style={{ fontSize: big ? '1.4rem' : '0.75rem' }}>
            {customText}
          </span>
        </div>
      ) : null}
    </div>
  );
}

export default function App() {
  const [gender, setGender] = useState('Men');
  const [activeCategories, setActiveCategories] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalSize, setModalSize] = useState('M');
  const [modalQty, setModalQty] = useState(1);
  const [modalCustomText, setModalCustomText] = useState('');

  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [cardName, setCardName] = useState('RAHUL VERMA');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('123');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const filtered = useMemo(() => {
    const g = gender.toLowerCase();
    return PRODUCTS.filter((p) => {
      const genderMatch = g === 'kids'
        ? p.gender === 'kids'
        : (p.gender === g || p.gender === 'unisex');
      const categoryMatch = activeCategories.length === 0 || activeCategories.includes(p.category);
      return genderMatch && categoryMatch;
    });
  }, [gender, activeCategories]);

  const cartCount = cart.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = cart.reduce((sum, l) => sum + l.qty * l.product.price, 0);

  useEffect(() => {
    function onKey(e) {
      if (e.key !== 'Escape') return;
      if (paymentSuccess) return;
      if (checkoutOpen) setCheckoutOpen(false);
      else if (selectedProduct) setSelectedProduct(null);
      else if (cartOpen) setCartOpen(false);
      else if (sidebarOpen) setSidebarOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [checkoutOpen, selectedProduct, cartOpen, sidebarOpen, paymentSuccess]);

  function openProduct(product) {
    setSelectedProduct(product);
    setModalSize('M');
    setModalQty(1);
    setModalCustomText('');
  }

  function toggleCategory(cat) {
    setActiveCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  }

  function addToCart() {
    if (!selectedProduct) return;
    setCart((prev) => {
      const key = (l) => l.product.id === selectedProduct.id && l.size === modalSize && l.customText === modalCustomText;
      const existing = prev.find(key);
      if (existing) {
        return prev.map((l) => (key(l) ? { ...l, qty: l.qty + modalQty } : l));
      }
      return [...prev, { cartId: Date.now() + Math.random(), product: selectedProduct, size: modalSize, qty: modalQty, customText: modalCustomText }];
    });
    setSelectedProduct(null);
    setCartOpen(true);
  }

  function updateQty(cartId, delta) {
    setCart((prev) =>
      prev
        .map((l) => (l.cartId === cartId ? { ...l, qty: l.qty + delta } : l))
        .filter((l) => l.qty > 0)
    );
  }

  function removeLine(cartId) {
    setCart((prev) => prev.filter((l) => l.cartId !== cartId));
  }

  function handlePay() {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
      setCart([]);
    }, 2000);
  }

  function closeSuccessAndReset() {
    setPaymentSuccess(false);
    setCheckoutOpen(false);
    setCartOpen(false);
  }

  return (
    <div className="min-h-screen bg-cream text-ink font-sans" style={{ fontFamily: 'ui-sans-serif, system-ui, -apple-system, sans-serif' }}>
      <style>{`
        .bg-cream{background-color:#FAF9F6;}
        .bg-sand{background-color:#F5F2EB;}
        .bg-sand-dark{background-color:#EDE8DC;}
        .text-ink{color:#171512;}
        .text-ink-soft{color:#6B6558;}
        .bg-ink{background-color:#171512;}
        .text-cream{color:#FAF9F6;}
        .border-line{border-color:#E4DECF;}
        .bg-olive{background-color:#5C5F45;}
        .text-olive{color:#5C5F45;}
        .ring-ink{--tw-ring-color:#171512;}
        @keyframes slideInRight{from{transform:translateX(100%)}to{transform:translateX(0)}}
        @keyframes slideInLeft{from{transform:translateX(-100%)}to{transform:translateX(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes scaleIn{from{opacity:0;transform:scale(.96) translateY(8px)}to{opacity:1;transform:scale(1) translateY(0)}}
        @keyframes popIn{from{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}
        .anim-slide-right{animation:slideInRight .32s cubic-bezier(.22,.9,.34,1) forwards;}
        .anim-slide-left{animation:slideInLeft .32s cubic-bezier(.22,.9,.34,1) forwards;}
        .anim-fade{animation:fadeIn .22s ease forwards;}
        .anim-scale{animation:scaleIn .28s cubic-bezier(.22,.9,.34,1) forwards;}
        .anim-pop{animation:popIn .35s cubic-bezier(.22,.9,.34,1) forwards;}
        @media (prefers-reduced-motion: reduce){
          .anim-slide-right,.anim-slide-left,.anim-fade,.anim-scale,.anim-pop{animation:none;}
        }
      `}</style>

      {/* ---------------- HEADER ---------------- */}
      <header className="sticky top-0 z-30 bg-cream/95 backdrop-blur border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              aria-label="Open category filters"
              className="p-2 rounded-full hover:bg-sand-dark transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-black tracking-tight text-lg sm:text-xl select-none">69 LABS</span>
          </div>

          <nav className="flex items-center gap-1 bg-sand-dark rounded-full p-1" aria-label="Shop by">
            {GENDERS.map((g) => (
              <button
                key={g}
                onClick={() => setGender(g)}
                className={
                  "px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink " +
                  (gender === g ? "bg-ink text-cream" : "text-ink-soft hover:text-ink")
                }
              >
                {g}
              </button>
            ))}
          </nav>

          <button
            onClick={() => setCartOpen(true)}
            aria-label={"Open cart, " + cartCount + " items"}
            className="relative p-2 rounded-full hover:bg-sand-dark transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-ink text-cream text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {activeCategories.length > 0 && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-3 flex flex-wrap gap-2">
            {activeCategories.map((c) => (
              <button
                key={c}
                onClick={() => toggleCategory(c)}
                className="flex items-center gap-1 bg-sand-dark text-ink-soft text-xs font-medium px-3 py-1 rounded-full hover:bg-ink hover:text-cream transition-colors"
              >
                {c} <X className="w-3 h-3" />
              </button>
            ))}
            <button onClick={() => setActiveCategories([])} className="text-xs font-medium text-ink-soft underline underline-offset-2 hover:text-ink">
              Clear all
            </button>
          </div>
        )}
      </header>

      {/* ---------------- CATEGORY SIDEBAR ---------------- */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 flex">
          <div className="absolute inset-0 bg-ink/40 anim-fade" onClick={() => setSidebarOpen(false)} />
          <div className="relative w-full max-w-xs bg-cream h-full shadow-2xl anim-slide-left flex flex-col">
            <div className="flex items-center justify-between px-5 h-16 border-b border-line">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4" />
                <span className="font-bold tracking-tight">Filter by category</span>
              </div>
              <button onClick={() => setSidebarOpen(false)} aria-label="Close filters" className="p-2 rounded-full hover:bg-sand-dark">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-2">
              {CATEGORIES.map((cat) => {
                const Icon = CATEGORY_ICON[cat];
                const active = activeCategories.includes(cat);
                return (
                  <button
                    key={cat}
                    onClick={() => toggleCategory(cat)}
                    className={
                      "w-full flex items-center justify-between px-5 py-3.5 text-left transition-colors " +
                      (active ? "bg-sand-dark" : "hover:bg-sand")
                    }
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="w-4 h-4 text-ink-soft" strokeWidth={1.6} />
                      <span className="text-sm font-medium">{cat}</span>
                    </span>
                    {active && <Check className="w-4 h-4" />}
                  </button>
                );
              })}
            </div>
            <div className="p-5 border-t border-line">
              <button
                onClick={() => setSidebarOpen(false)}
                className="w-full bg-ink text-cream text-sm font-semibold py-3 rounded-full hover:opacity-90 transition-opacity"
              >
                Show {filtered.length} results
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- MAIN CATALOG ---------------- */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">{gender}'s catalog</h1>
          <p className="text-ink-soft text-sm mt-1">{filtered.length} items{activeCategories.length ? ' \u00b7 filtered' : ''}</p>
        </div>

        {filtered.length === 0 ? (
          <div className="py-24 text-center text-ink-soft">
            <p className="font-semibold">No items match this filter yet.</p>
            <p className="text-sm mt-1">Clear a category to see more of the {gender.toLowerCase()}'s range.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filtered.map((product) => (
              <button
                key={product.id}
                onClick={() => openProduct(product)}
                className="text-left group focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink rounded-xl"
              >
                <ProductVisual product={product} />
                <div className="mt-2.5 px-0.5">
                  <p className="text-sm font-medium leading-snug line-clamp-2 group-hover:underline">{product.name}</p>
                  <p className="text-sm font-bold mt-1">{formatINR(product.price)}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </main>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="border-t border-line mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col items-center gap-2 text-center">
          <span className="font-black tracking-tight text-lg">69 LABS</span>
          <p className="text-xs text-ink-soft">&copy; 2026 69 LABS. All rights reserved.</p>
          <p className="text-xs text-ink-soft">dev by vineet</p>
        </div>
      </footer>

      {/* ---------------- PRODUCT MODAL ---------------- */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <div className="absolute inset-0 bg-ink/40 anim-fade" onClick={() => setSelectedProduct(null)} />
          <div className="relative bg-cream w-full sm:max-w-2xl sm:rounded-2xl rounded-t-2xl max-h-[92vh] overflow-y-auto anim-scale">
            <div className="sticky top-0 bg-cream flex justify-end p-3 z-10">
              <button onClick={() => setSelectedProduct(null)} aria-label="Close product details" className="p-2 rounded-full hover:bg-sand-dark">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid sm:grid-cols-2 gap-6 px-6 pb-6 -mt-8">
              <ProductVisual product={selectedProduct} customText={modalCustomText} big />
              <div className="flex flex-col">
                {selectedProduct.tag && (
                  <span className="inline-block w-fit bg-sand-dark text-ink-soft text-[10px] font-bold tracking-widest uppercase px-2 py-1 rounded-full mb-2">
                    {selectedProduct.tag}
                  </span>
                )}
                <h2 className="text-xl font-black tracking-tight leading-tight">{selectedProduct.name}</h2>
                <p className="text-ink-soft text-sm mt-2">{selectedProduct.category} &middot; Premium streetwear cut, true to size.</p>
                <p className="text-2xl font-bold mt-4">{formatINR(selectedProduct.price)}</p>

                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft mb-2">Size</p>
                  <div className="flex gap-2">
                    {SIZES.map((s) => (
                      <button
                        key={s}
                        onClick={() => setModalSize(s)}
                        className={
                          "w-11 h-11 rounded-full text-sm font-semibold border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink " +
                          (modalSize === s ? "bg-ink text-cream border-ink" : "border-line text-ink hover:border-ink")
                        }
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <label className="text-xs font-semibold uppercase tracking-wide text-ink-soft mb-2 block" htmlFor="customText">
                    Add custom text print
                  </label>
                  <input
                    id="customText"
                    type="text"
                    maxLength={24}
                    value={modalCustomText}
                    onChange={(e) => setModalCustomText(e.target.value)}
                    placeholder="e.g. VINEET"
                    className="w-full bg-sand border border-line rounded-lg px-3 py-2.5 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                  />
                  <p className="text-[11px] text-ink-soft mt-1">Preview updates live on the mockup.</p>
                </div>

                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft mb-2">Quantity</p>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setModalQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="w-9 h-9 rounded-full border border-line flex items-center justify-center hover:border-ink"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-6 text-center font-semibold">{modalQty}</span>
                    <button
                      onClick={() => setModalQty((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="w-9 h-9 rounded-full border border-line flex items-center justify-center hover:border-ink"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <button
                  onClick={addToCart}
                  className="mt-8 w-full bg-ink text-cream font-semibold py-3.5 rounded-full hover:opacity-90 transition-opacity"
                >
                  Add to cart &middot; {formatINR(selectedProduct.price * modalQty)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- CART DRAWER ---------------- */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-ink/40 anim-fade" onClick={() => setCartOpen(false)} />
          <div className="relative w-full max-w-md bg-cream h-full shadow-2xl anim-slide-right flex flex-col">
            <div className="flex items-center justify-between px-5 h-16 border-b border-line">
              <span className="font-bold tracking-tight">Your bag &middot; {cartCount}</span>
              <button onClick={() => setCartOpen(false)} aria-label="Close cart" className="p-2 rounded-full hover:bg-sand-dark">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-ink-soft py-16">
                  <ShoppingBag className="w-8 h-8 mb-3 opacity-40" />
                  <p className="font-medium">Your bag is empty.</p>
                  <p className="text-sm mt-1">Add something from the catalog to see it here.</p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {cart.map((line) => (
                    <li key={line.cartId} className="flex gap-3">
                      <div className="w-20 flex-shrink-0">
                        <ProductVisual product={line.product} customText={line.customText} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium leading-snug line-clamp-2">{line.product.name}</p>
                        <p className="text-xs text-ink-soft mt-1">
                          Size {line.size}{line.customText ? ` \u00b7 "${line.customText}"` : ''}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQty(line.cartId, -1)}
                              aria-label="Decrease quantity"
                              className="w-7 h-7 rounded-full border border-line flex items-center justify-center hover:border-ink"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-5 text-center text-sm font-semibold">{line.qty}</span>
                            <button
                              onClick={() => updateQty(line.cartId, 1)}
                              aria-label="Increase quantity"
                              className="w-7 h-7 rounded-full border border-line flex items-center justify-center hover:border-ink"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-sm font-bold">{formatINR(line.product.price * line.qty)}</span>
                        </div>
                        <button
                          onClick={() => removeLine(line.cartId)}
                          className="text-[11px] text-ink-soft underline underline-offset-2 mt-1.5 hover:text-ink"
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-line p-5">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-ink-soft">Subtotal</span>
                  <span className="text-lg font-bold">{formatINR(subtotal)}</span>
                </div>
                <button
                  onClick={() => setCheckoutOpen(true)}
                  className="w-full bg-ink text-cream font-semibold py-3.5 rounded-full hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  Proceed to checkout <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ---------------- CHECKOUT / PAYMENT MODAL ---------------- */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-ink/50 anim-fade" onClick={() => !isProcessing && !paymentSuccess && setCheckoutOpen(false)} />

          {!paymentSuccess ? (
            <div className="relative bg-cream w-full max-w-md rounded-2xl p-6 anim-scale">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  <span className="font-bold tracking-tight">69 LABS Sandbox Checkout</span>
                </div>
                {!isProcessing && (
                  <button onClick={() => setCheckoutOpen(false)} aria-label="Close checkout" className="p-1.5 rounded-full hover:bg-sand-dark">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <p className="text-xs text-ink-soft bg-sand-dark rounded-lg px-3 py-2 mb-5">
                Test mode &mdash; no real payment is processed. Prefilled with sandbox card data.
              </p>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-ink-soft mb-1.5 block">Cardholder name</label>
                  <input
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    disabled={isProcessing}
                    className="w-full bg-sand border border-line rounded-lg px-3 py-2.5 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink disabled:opacity-60"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-ink-soft mb-1.5 block">Card number</label>
                  <input
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    disabled={isProcessing}
                    className="w-full bg-sand border border-line rounded-lg px-3 py-2.5 text-sm font-mono tracking-wider focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink disabled:opacity-60"
                  />
                </div>
                <div className="flex gap-3">
                  <div className="flex-1">
                    <label className="text-xs font-semibold uppercase tracking-wide text-ink-soft mb-1.5 block">Expiry</label>
                    <input
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      disabled={isProcessing}
                      className="w-full bg-sand border border-line rounded-lg px-3 py-2.5 text-sm font-mono focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink disabled:opacity-60"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="text-xs font-semibold uppercase tracking-wide text-ink-soft mb-1.5 block">CVV</label>
                    <input
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      disabled={isProcessing}
                      className="w-full bg-sand border border-line rounded-lg px-3 py-2.5 text-sm font-mono focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink disabled:opacity-60"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-6 mb-4">
                <span className="text-sm text-ink-soft">Total due</span>
                <span className="text-lg font-bold">{formatINR(subtotal)}</span>
              </div>

              <button
                onClick={handlePay}
                disabled={isProcessing}
                className="w-full bg-ink text-cream font-semibold py-3.5 rounded-full hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Authorizing payment&hellip;
                  </>
                ) : (
                  <>Pay {formatINR(subtotal)}</>
                )}
              </button>
            </div>
          ) : (
            <div className="relative bg-cream w-full max-w-sm rounded-2xl p-8 text-center anim-pop">
              <div className="w-16 h-16 rounded-full bg-olive/10 flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-9 h-9 text-olive" strokeWidth={1.6} />
              </div>
              <h3 className="text-lg font-black tracking-tight mb-2">Payment authorized successfully via 69 LABS Sandbox Mode.</h3>
              <p className="text-sm text-ink-soft mb-6">Your cart has been cleared. This was a test transaction &mdash; no card was charged.</p>
              <button
                onClick={closeSuccessAndReset}
                className="w-full bg-ink text-cream font-semibold py-3 rounded-full hover:opacity-90 transition-opacity"
              >
                Continue shopping
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
