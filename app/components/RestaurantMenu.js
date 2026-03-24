"use client";
import { useEffect, useState } from "react";

export default function RestaurantMenu() {
  const [data, setData] = useState(null);
  const [activeCategory, setActiveCategory] = useState("starters");
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://ynov-escape.vercel.app/api/v2/menu",
        );
        if (!response.ok) {
          throw new Error(`Erreur HTTP ! statut: ${response.status}`);
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        console.error("Erreur lors du chargement du menu", err);
      }
    };
    fetchData();
  }, []);

  if (!data)
    return (
      <div className="min-h-screen flex items-center justify-center text-xl text-slate-500">
        Chargement du menu...
      </div>
    );

  const { restaurant, data: menuItems } = data;

  const addToCart = (item) => {
    setCart((prev) => [...prev, item]);
  };

  const removeFromCart = (indexToRemove) => {
    setCart((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  const cartTotal = cart.reduce((acc, item) => acc + item.price, 0);

  const filteredItems = menuItems.filter((item) => item.category === activeCategory);

  const categories = ["starters", "mains", "desserts", "drinks"];
  const categoryLabels = {
    starters: "Entrées",
    mains: "Plats",
    desserts: "Desserts",
    drinks: "Boissons",
  };

  return (
    <div className="max-w-6xl mx-auto p-6 font-sans text-slate-800 pb-32">
      {/* Header Restaurant */}
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold mb-2 text-slate-900">{restaurant.name}</h1>
        <div className="flex justify-center items-center gap-4 text-slate-600 mb-4 text-sm md:text-base">
          <span className="font-medium bg-slate-100 px-3 py-1 rounded-full">{restaurant.cuisine}</span>
          <span className="text-yellow-500 font-bold flex items-center gap-1">★ {restaurant.rating}</span>
          <span className="font-mono text-slate-400">{restaurant.priceRange}</span>
        </div>
        <p className="text-slate-500 max-w-lg mx-auto text-sm">{restaurant.address}</p>
      </header>

      {/* Navigation Catégories */}
      <nav className="flex flex-wrap justify-center gap-3 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full font-semibold transition-all duration-200 ${
              activeCategory === cat
                ? "bg-slate-900 text-white shadow-lg scale-105"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {categoryLabels[cat]}
          </button>
        ))}
      </nav>

      {/* Grille Menu */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item) => (
          <div key={item.id} className={`bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col ${!item.isAvailable ? "opacity-60 grayscale-[0.8]" : ""}`}>
            <div className="relative h-48 overflow-hidden bg-slate-100">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
              {item.isPopular && (
                <span className="absolute top-3 right-3 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  Populaire
                </span>
              )}
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-slate-900 leading-tight">{item.name}</h3>
                <span className="text-lg font-semibold text-emerald-600 whitespace-nowrap ml-2">{item.price} €</span>
              </div>
              
              <p className="text-slate-500 text-sm mb-4 flex-1 line-clamp-3">{item.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {item.tags.map((tag) => (
                  <span key={tag} className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-md font-bold ${
                    tag === "vegetarian" ? "bg-green-100 text-green-700" :
                    tag === "vegan" ? "bg-emerald-100 text-emerald-700" :
                    tag === "gluten-free" ? "bg-orange-100 text-orange-700" :
                    "bg-slate-100 text-slate-600"
                  }`}>
                    {tag}
                  </span>
                ))}
              </div>

              <button
                onClick={() => addToCart(item)}
                disabled={!item.isAvailable}
                className={`w-full py-3 rounded-xl font-bold transition-transform active:scale-95 ${
                  item.isAvailable
                    ? "bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/20"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                }`}
              >
                {item.isAvailable ? "Ajouter au panier" : "Épuisé"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Panier Flottant (s'affiche uniquement si articles présents) */}
      {cart.length > 0 && (
        <div className="fixed bottom-6 right-6 left-6 md:left-auto md:w-96 bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl border border-slate-200 p-6 z-50 animate-in slide-in-from-bottom-10">
          <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-2">
            <h2 className="text-lg font-bold text-slate-900">Votre commande</h2>
            <span className="bg-slate-900 text-white text-xs font-bold px-2 py-1 rounded-full">{cart.length}</span>
          </div>
          
          <div className="max-h-48 overflow-y-auto mb-4 space-y-3 pr-2 scrollbar-thin">
            {cart.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-sm group">
                <span className="truncate max-w-[180px] text-slate-700">{item.name}</span>
                <div className="flex items-center gap-3">
                  <span className="font-medium text-slate-900">{item.price} €</span>
                  <button onClick={() => removeFromCart(idx)} className="text-slate-300 hover:text-red-500 transition-colors">✕</button>
                </div>
              </div>
            ))}
          </div>
          
          <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-xl font-bold transition-colors shadow-lg shadow-emerald-500/30 flex justify-between px-6">
            <span>Commander</span>
            <span>{cartTotal.toFixed(2)} €</span>
          </button>
        </div>
      )}
    </div>
  );
}