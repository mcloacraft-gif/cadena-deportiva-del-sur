import React, { useState, useEffect } from 'react';

// --- ICONOS INTEGRADOS (SVG) PARA EVITAR DEPENDENCIAS ---
const Icons = {
  Settings: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
  ),
  Tv: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="15" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/></svg>
  ),
  Trash: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
  ),
  Plus: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
  ),
  Phone: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
  ),
  Lock: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
  ),
  Fire: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>
  ),
  Cart: ({ count }) => (
    <div className="relative">
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
      {count > 0 && (
        <span className="absolute -top-2 -right-2 bg-gradient-to-r from-orange-500 to-red-600 text-white text-xs font-black rounded-full h-5 w-5 flex items-center justify-center animate-bounce shadow-md">
          {count}
        </span>
      )}
    </div>
  )
};

export default function App() {
  // --- CONFIGURACIONES POR DEFECTO CON CONTENIDO JUVENIL Y WHATSAPP ACTUALIZADO ---
  const defaultBrand = {
    name: "CADENA DEPORTIVA DEL SUR",
    slogan: "¡Donde el deporte quema! 🔥 Transmisiones brutales en HD, marcadores al segundo y el merchandising oficial de tus clubes en un solo portal.",
    phone: "936044988", // Actualizado según indicación del usuario
    heroTitle: "Siente la verdadera adrenalina del Sur",
    heroSubtitle: "La cancha en vivo, la hinchada activa en el chat y las camisetas oficiales que sudas con el alma. @CadenaDeportivaDelSur #LaPasiónDelSur",
    accentColor: "#ff5722",
    logoUrl: "" // Vacío por defecto para usar nuestro SVG interactivo, o el usuario puede pegar aquí su URL de Facebook
  };

  const defaultMatches = [
    { id: 1, teamA: "FBC Melgar", scoreA: 2, teamB: "Cienciano", scoreB: 1, status: "En Vivo", detail: "Min 82", category: "Fútbol" },
    { id: 2, teamA: "Alfonso Ugarte", scoreA: 0, teamB: "Bolognesi Tacna", scoreB: 0, status: "Próximamente", detail: "Hoy 20:00", category: "Fútbol" },
    { id: 3, teamA: "Cusco FC", scoreA: 3, teamB: "Atlético Grau", scoreB: 2, status: "Finalizado", detail: "Término", category: "Fútbol" },
    { id: 4, teamA: "Faraday Arequipa", scoreA: 95, teamB: "Gladiadores Puno", scoreB: 88, status: "Finalizado", detail: "Término", category: "Básquet" }
  ];

  const defaultProducts = [
    { id: 1, name: "Camiseta Oficial Melgar 'La Sangre del Misti' 2026", price: 159.90, category: "Camisetas", emoji: "🔴", stock: 15, isFeatured: true },
    { id: 2, name: "Zapatillas Running 'Viento del Sur' Pro", price: 289.00, category: "Calzado", emoji: "👟", stock: 8, isFeatured: true },
    { id: 3, name: "Pelota de Oro Liga Sureña 'Apu Peak'", price: 79.90, category: "Accesorios", emoji: "⚽", stock: 24, isFeatured: false },
    { id: 4, name: "Gorra Urbana 'Fuerza Sur' Ajustable", price: 45.00, category: "Accesorios", emoji: "🧢", stock: 30, isFeatured: false },
    { id: 5, name: "Casaca Cortaviento Cienciano 'El Imperio' 2026", price: 189.90, category: "Camisetas", emoji: "👑", stock: 12, isFeatured: true },
    { id: 6, name: "Chimpunes de Hule 'Rayo Volcánico'", price: 349.00, category: "Calzado", emoji: "⚡", stock: 5, isFeatured: true }
  ];

  const defaultStandings = [
    { id: 1, team: "FBC Melgar", pj: 10, g: 8, e: 1, p: 1, pts: 25 },
    { id: 2, team: "Cienciano", pj: 10, g: 7, e: 2, p: 1, pts: 23 },
    { id: 3, team: "Cusco FC", pj: 10, g: 5, e: 3, p: 2, pts: 18 },
    { id: 4, team: "Alfonso Ugarte", pj: 10, g: 4, e: 2, p: 4, pts: 14 },
    { id: 5, team: "Bolognesi Tacna", pj: 10, g: 3, e: 3, p: 4, pts: 12 },
    { id: 6, team: "Atlético Grau", pj: 10, g: 2, e: 1, p: 7, pts: 7 }
  ];

  const [brand, setBrand] = useState(() => {
    const saved = localStorage.getItem('cadena_brand_v2');
    return saved ? JSON.parse(saved) : defaultBrand;
  });

  const [matches, setMatches] = useState(() => {
    const saved = localStorage.getItem('cadena_matches_v2');
    return saved ? JSON.parse(saved) : defaultMatches;
  });

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('cadena_products_v2');
    return saved ? JSON.parse(saved) : defaultProducts;
  });

  const [standings, setStandings] = useState(() => {
    const saved = localStorage.getItem('cadena_standings_v2');
    return saved ? JSON.parse(saved) : defaultStandings;
  });

  // Guardar datos automáticamente cuando cambien
  useEffect(() => {
    localStorage.setItem('cadena_brand_v2', JSON.stringify(brand));
  }, [brand]);

  useEffect(() => {
    localStorage.setItem('cadena_matches_v2', JSON.stringify(matches));
  }, [matches]);

  useEffect(() => {
    localStorage.setItem('cadena_products_v2', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('cadena_standings_v2', JSON.stringify(standings));
  }, [standings]);

  // --- ESTADOS DE LA INTERFAZ Y SEGURIDAD ---
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [adminSection, setAdminSection] = useState("general");
  const [activeTab, setActiveTab] = useState("inicio"); 
  const [categoryFilter, setCategoryFilter] = useState("Todos");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [enteredPin, setEnteredPin] = useState("");
  const [pinError, setPinError] = useState("");

  const [memberName, setMemberName] = useState("");
  const [memberTeam, setMemberTeam] = useState("FBC Melgar");
  const [generatedCard, setGeneratedCard] = useState(null);
  const [notification, setNotification] = useState("");

  // Chats de transmisión simulados juveniles
  const [chatMessages, setChatMessages] = useState([
    { user: "Leo_Arequipa", text: "¡Oe, Melgar está jugando a otro nivel hoy! 🔴⚫" },
    { user: "CuscoCholo", text: "¡Cienciano empata esto en el segundo tiempo, guarden mi comentario! 👑" },
    { user: "Guty_Sports", text: "Qué bien fluye esta transmisión, directo en mi celu sin trabarse 🔥" },
    { user: "PunoExtremo", text: "Mañana revienta el clásico de Básquet Faraday vs Gladiadores!" }
  ]);
  const [newChatMessage, setNewChatMessage] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);

  // Simulador de marcador en vivo
  useEffect(() => {
    const interval = setInterval(() => {
      setMatches(prev => prev.map(m => {
        if (m.status === "En Vivo" && Math.random() > 0.75) {
          const goalForA = Math.random() > 0.5;
          const newScoreA = goalForA ? m.scoreA + 1 : m.scoreA;
          const newScoreB = !goalForA ? m.scoreB + 1 : m.scoreB;
          showNotification(`⚽ ¡GOOOL! ${goalForA ? m.teamA : m.teamB} la mandó a guardar.`);
          return {
            ...m,
            scoreA: newScoreA,
            scoreB: newScoreB,
            detail: "Min " + (parseInt(m.detail.replace("Min ", "")) + 1)
          };
        }
        return m;
      }));
    }, 20000);
    return () => clearInterval(interval);
  }, []);

  // Simular chat de fanáticos que entran al stream
  useEffect(() => {
    if (!isStreaming) return;
    const interval = setInterval(() => {
      const activeComments = [
        "¡Qué paseeee de gol! 🤯",
        "A qué hora entra el delantero estrella???",
        "Esta transmisión está fina, fina 🍿",
        "¡Vamos Sur, no se queden!",
        "#LaPasiónDelSur en la casa!",
        "¡Melgar de mi vida, mete un gol más!",
        "La hinchada de Tacna reportándose 📣"
      ];
      const usersList = ["Socio_Tacna", "AqpDeportes", "Cusco_Boy", "Ruth_10", "CholoPower", "Xavi_01"];
      const randomUser = usersList[Math.floor(Math.random() * usersList.length)];
      const randomComment = activeComments[Math.floor(Math.random() * activeComments.length)];
      setChatMessages(prev => [...prev, { user: randomUser, text: randomComment }].slice(-15)); // Mantener últimos 15
    }, 4500);
    return () => clearInterval(interval);
  }, [isStreaming]);

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(""), 4500);
  };

  // --- MANEJADORES DE CARRITO ---
  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showNotification(`🛒 '${product.name}' añadido al carrito`);
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
    setIsCartOpen(false);
    showNotification("✅ ¡Redirigiendo a tu WhatsApp con la orden!");
  };

  const getCartTotal = () => {
    return cart.reduce((acc, item) => acc + (item.price * item.qty), 0).toFixed(2);
  };

  // --- MANEJADOR DE SEGURIDAD (PIN) ---
  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (enteredPin === "2026") { // El PIN secreto configurado
      setIsAdminMode(true);
      setShowPinModal(false);
      setPinError("");
      setEnteredPin("");
      showNotification("🔓 Consola Administrador Desbloqueada con Éxito");
    } else {
      setPinError("¡PIN Incorrecto! Inténtalo de nuevo.");
      setEnteredPin("");
    }
  };

  // --- CMS HANDLERS ---
  const handleUpdateMatch = (id, field, value) => {
    setMatches(prev => prev.map(m => m.id === id ? { ...m, [field]: value } : m));
  };

  const handleAddMatch = () => {
    setMatches(prev => [...prev, {
      id: Date.now(),
      teamA: "Nuevo Club Local",
      scoreA: 0,
      teamB: "Nuevo Club Visita",
      scoreB: 0,
      status: "Próximamente",
      detail: "Fecha por programar",
      category: "Fútbol"
    }]);
  };

  const handleDeleteMatch = (id) => {
    setMatches(prev => prev.filter(m => m.id !== id));
  };

  const handleUpdateProduct = (id, field, value) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const handleAddProduct = () => {
    setProducts(prev => [...prev, {
      id: Date.now(),
      name: "Nuevo Outfit Deportivo",
      price: 89.90,
      category: "Accesorios",
      emoji: "🔥",
      stock: 15,
      isFeatured: false
    }]);
  };

  const handleDeleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const handleUpdateStanding = (id, field, value) => {
    setStandings(prev => prev.map(s => {
      if (s.id === id) {
        const updated = { ...s, [field]: parseInt(value) || 0 };
        if (field === 'g' || field === 'e') {
          const g = field === 'g' ? parseInt(value) || 0 : s.g;
          const e = field === 'e' ? parseInt(value) || 0 : s.e;
          updated.pts = (g * 3) + e;
        }
        return updated;
      }
      return s;
    }));
  };

  const handleAddStanding = () => {
    setStandings(prev => [...prev, { id: Date.now(), team: "Nuevo Club del Sur", pj: 0, g: 0, e: 0, p: 0, pts: 0 }]);
  };

  const handleDeleteStanding = (id) => {
    setStandings(prev => prev.filter(s => s.id !== id));
  };

  const sendChatMessage = (e) => {
    e.preventDefault();
    if (!newChatMessage.trim()) return;
    setChatMessages(prev => [...prev, { user: "Tú", text: newChatMessage }]);
    setNewChatMessage("");
  };

  const handleGenerateCard = (e) => {
    e.preventDefault();
    if (!memberName.trim()) return;
    setGeneratedCard({
      id: Math.floor(100000 + Math.random() * 900000),
      name: memberName.toUpperCase(),
      team: memberTeam,
      date: new Date().toLocaleDateString()
    });
    showNotification("🎟️ Carnet de Socio Digital generado para compartir!");
  };

  const restoreDefaults = () => {
    if (confirm("¿Deseas restablecer de fábrica los datos originales?")) {
      setBrand(defaultBrand);
      setMatches(defaultMatches);
      setProducts(defaultProducts);
      setStandings(defaultStandings);
      localStorage.clear();
      showNotification("🔄 Datos restablecidos.");
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-orange-500 selection:text-white">
      
      {/* NOTIFICACIÓN FLOTANTE */}
      {notification && (
        <div className="fixed top-4 right-4 z-50 bg-gradient-to-r from-orange-600 to-red-600 text-white font-black px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 border border-orange-400 animate-bounce">
          <Icons.Fire />
          <p className="text-sm">{notification}</p>
        </div>
      )}

      {/* HEADER PRINCIPAL */}
      <header className="border-b border-zinc-800 bg-zinc-900/90 backdrop-blur sticky top-0 z-40 transition-all">
        {/* Barra de anuncio dinámica para jóvenes */}
        <div className="bg-gradient-to-r from-orange-600 via-red-600 to-orange-600 text-white text-xs font-black py-2 px-4 flex justify-between items-center tracking-wide">
          <p className="truncate">🔥 EN VIVO: Sintonizando la Copa Sur de Fútbol & Básquetbol. ¡Únete a la tribuna virtual!</p>
          <div className="flex gap-4">
            <span className="hidden sm:inline">📲 WhatsApp Oficial: {brand.phone}</span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* LOGO DEPORTIVO PREMIUM VECTORIAL */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab("inicio")}>
            {brand.logoUrl ? (
              <img src={brand.logoUrl} alt="Logo Cadena Deportiva" className="h-12 w-12 object-contain rounded-xl" />
            ) : (
              <div className="bg-gradient-to-br from-orange-500 via-red-600 to-amber-500 text-white h-12 w-12 rounded-xl flex items-center justify-center font-black text-2xl tracking-tighter shadow-lg shadow-orange-600/30 border border-orange-400">
                <svg viewBox="0 0 100 100" className="w-9 h-9 fill-current">
                  <polygon points="50,5 95,25 95,75 50,95 5,75 5,25" fill="none" stroke="currentColor" strokeWidth="8"/>
                  <polygon points="50,15 85,30 85,70 50,85 15,70 15,30" className="opacity-40" />
                  <path d="M30,40 L50,25 L70,40 L70,60 L50,75 L30,60 Z" />
                  <circle cx="50" cy="50" r="8" className="fill-orange-500 animate-pulse" />
                </svg>
              </div>
            )}
            <div>
              <h1 className="font-black text-xl tracking-wider text-white">
                {brand.name}
              </h1>
              <p className="text-[10px] text-orange-500 font-bold uppercase tracking-widest -mt-1">
                La Red del Deporte Sureño #LaPasiónDelSur
              </p>
            </div>
          </div>

          {/* Navegación del Sitio */}
          <nav className="flex items-center gap-1 bg-zinc-950/80 p-1 rounded-xl border border-zinc-800/80 w-full md:w-auto overflow-x-auto scrollbar-none">
            <button 
              onClick={() => setActiveTab("inicio")}
              className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition flex items-center justify-center gap-2 ${activeTab === 'inicio' ? 'bg-orange-600 text-white shadow' : 'text-zinc-400 hover:text-white'}`}
            >
              Inicio
            </button>
            <button 
              onClick={() => setActiveTab("stream")}
              className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition flex items-center justify-center gap-2 ${activeTab === 'stream' ? 'bg-orange-600 text-white shadow' : 'text-zinc-400 hover:text-white'}`}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
              </span>
              TV En Vivo
            </button>
            <button 
              onClick={() => setActiveTab("tienda")}
              className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition flex items-center justify-center gap-2 ${activeTab === 'tienda' ? 'bg-orange-600 text-white shadow' : 'text-zinc-400 hover:text-white'}`}
            >
              Tienda Oficial
            </button>
            <button 
              onClick={() => setActiveTab("posiciones")}
              className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition flex items-center justify-center gap-2 ${activeTab === 'posiciones' ? 'bg-orange-600 text-white shadow' : 'text-zinc-400 hover:text-white'}`}
            >
              Posiciones
            </button>
          </nav>

          {/* Carrito de Compras */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="p-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition border border-zinc-700 text-zinc-100"
            >
              <Icons.Cart count={cart.length} />
            </button>
          </div>
        </div>
      </header>

      {/* --- PANEL DE ADMINISTRADOR / CMS EDITABLE (SECCIÓN DE SEGURIDAD PROTEGIDA) --- */}
      {isAdminMode && (
        <section className="bg-zinc-900 border-b-4 border-orange-500 shadow-2xl animate-fade-in relative z-30">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-800 pb-4 mb-6">
              <div className="flex items-center gap-3 mb-4 md:mb-0">
                <div className="p-2 bg-orange-600/20 text-orange-500 rounded-lg">
                  <Icons.Settings />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    Consola del Administrador <span className="bg-red-500/20 text-red-500 text-[10px] uppercase font-black px-2 py-0.5 rounded">MODO EDICIÓN ACTIVADO</span>
                  </h2>
                  <p className="text-xs text-zinc-400">Modifica visualmente los marcadores, precios de tienda y el eslogan oficial.</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button 
                  onClick={restoreDefaults}
                  className="px-3 py-1.5 bg-red-950 hover:bg-red-900 text-red-400 hover:text-red-300 rounded-lg text-xs font-semibold border border-red-800/50 transition"
                >
                  Restablecer Fábrica
                </button>
                <button 
                  onClick={() => setIsAdminMode(false)}
                  className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg text-xs font-semibold transition"
                >
                  Cerrar Sesión Admin ×
                </button>
              </div>
            </div>

            {/* Pestañas de Edición */}
            <div className="flex gap-2 overflow-x-auto pb-3 mb-6 border-b border-zinc-800/50">
              {["general", "partidos", "productos", "posiciones"].map((sec) => (
                <button 
                  key={sec}
                  onClick={() => setAdminSection(sec)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition shrink-0 ${adminSection === sec ? 'bg-orange-600 text-white' : 'bg-zinc-950 text-zinc-400 hover:text-white'}`}
                >
                  Editar {sec}
                </button>
              ))}
            </div>

            {/* CONTENIDO EDICIÓN DEL CMS */}
            {adminSection === "general" && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs font-bold text-orange-500 uppercase mb-2">Nombre de Marca</label>
                  <input 
                    type="text" 
                    value={brand.name} 
                    onChange={(e) => setBrand({...brand, name: e.target.value.toUpperCase()})}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-orange-500 uppercase mb-2">WhatsApp Oficial de Atención (Solo números)</label>
                  <input 
                    type="text" 
                    value={brand.phone} 
                    onChange={(e) => setBrand({...brand, phone: e.target.value.replace(/[^0-9]/g, '')})}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-orange-500 uppercase mb-2">URL Logo Personalizado (Facebook, Imgur, etc.)</label>
                  <input 
                    type="text" 
                    placeholder="Deja vacío para usar el escudo deportivo original"
                    value={brand.logoUrl} 
                    onChange={(e) => setBrand({...brand, logoUrl: e.target.value})}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-orange-500 uppercase mb-2">Título Principal de Portada</label>
                  <input 
                    type="text" 
                    value={brand.heroTitle} 
                    onChange={(e) => setBrand({...brand, heroTitle: e.target.value})}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-orange-500 uppercase mb-2">Eslogan / Subtítulo</label>
                  <textarea 
                    value={brand.heroSubtitle} 
                    onChange={(e) => setBrand({...brand, heroSubtitle: e.target.value})}
                    rows="2"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>
            )}

            {adminSection === "partidos" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-bold uppercase text-orange-500">Administrar Partidos</h3>
                  <button onClick={handleAddMatch} className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 transition">
                    <Icons.Plus /> Agregar Partido
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {matches.map((match) => (
                    <div key={match.id} className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-3">
                      <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                        <select 
                          value={match.status} 
                          onChange={(e) => handleUpdateMatch(match.id, 'status', e.target.value)}
                          className="bg-zinc-900 text-xs font-bold rounded px-2 py-1 border border-zinc-800 text-orange-400"
                        >
                          <option value="En Vivo">🟢 En Vivo</option>
                          <option value="Finalizado">🔴 Finalizado</option>
                          <option value="Próximamente">🟡 Próximamente</option>
                        </select>
                        <button onClick={() => handleDeleteMatch(match.id)} className="text-red-500 hover:text-red-400 p-1"><Icons.Trash /></button>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <input type="text" value={match.teamA} onChange={(e) => handleUpdateMatch(match.id, 'teamA', e.target.value)} className="bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-xs text-white" />
                        <input type="text" value={match.teamB} onChange={(e) => handleUpdateMatch(match.id, 'teamB', e.target.value)} className="bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-xs text-white" />
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <input type="number" value={match.scoreA} onChange={(e) => handleUpdateMatch(match.id, 'scoreA', parseInt(e.target.value) || 0)} className="bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-xs text-center text-white" />
                        <input type="number" value={match.scoreB} onChange={(e) => handleUpdateMatch(match.id, 'scoreB', parseInt(e.target.value) || 0)} className="bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-xs text-center text-white" />
                        <input type="text" value={match.detail} onChange={(e) => handleUpdateMatch(match.id, 'detail', e.target.value)} className="bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-xs text-center text-white" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {adminSection === "productos" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-bold uppercase text-orange-500">Inventario de la Tienda</h3>
                  <button onClick={handleAddProduct} className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 transition">
                    <Icons.Plus /> Nuevo Ítem
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {products.map((product) => (
                    <div key={product.id} className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-3">
                      <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                        <span className="text-xs text-zinc-500">ID: {product.id}</span>
                        <button onClick={() => handleDeleteProduct(product.id)} className="text-red-500 hover:text-red-400 p-1"><Icons.Trash /></button>
                      </div>
                      <input type="text" value={product.name} onChange={(e) => handleUpdateProduct(product.id, 'name', e.target.value)} className="w-full bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-xs text-white" />
                      <div className="grid grid-cols-3 gap-2">
                        <input type="number" step="0.01" value={product.price} onChange={(e) => handleUpdateProduct(product.id, 'price', parseFloat(e.target.value) || 0)} className="bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-xs text-white" />
                        <select value={product.category} onChange={(e) => handleUpdateProduct(product.id, 'category', e.target.value)} className="bg-zinc-900 border border-zinc-800 rounded px-1 py-1 text-xs text-white">
                          <option value="Camisetas">Camisetas</option>
                          <option value="Calzado">Calzado</option>
                          <option value="Accesorios">Accesorios</option>
                        </select>
                        <input type="text" value={product.emoji} onChange={(e) => handleUpdateProduct(product.id, 'emoji', e.target.value)} className="bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-xs text-center text-white" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {adminSection === "posiciones" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-bold uppercase text-orange-500">Tabla de Clasificaciones</h3>
                  <button onClick={handleAddStanding} className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 transition">
                    <Icons.Plus /> Añadir Equipo
                  </button>
                </div>
                <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 overflow-x-auto">
                  <table className="w-full text-xs text-left text-zinc-300 min-w-[600px]">
                    <thead>
                      <tr className="text-[10px] uppercase font-bold text-zinc-500 border-b border-zinc-800">
                        <th className="py-2">Club</th>
                        <th className="py-2 text-center">PJ</th>
                        <th className="py-2 text-center">G</th>
                        <th className="py-2 text-center">E</th>
                        <th className="py-2 text-center">P</th>
                        <th className="py-2 text-center">PTS (Auto)</th>
                        <th className="py-2 text-right">Acción</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900">
                      {standings.map((team) => (
                        <tr key={team.id}>
                          <td className="py-1">
                            <input type="text" value={team.team} onChange={(e) => handleUpdateStanding(team.id, 'team', e.target.value)} className="bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-xs text-white" />
                          </td>
                          <td className="py-1 text-center">
                            <input type="number" value={team.pj} onChange={(e) => handleUpdateStanding(team.id, 'pj', e.target.value)} className="bg-zinc-900 border border-zinc-800 rounded w-12 py-1 text-center text-xs text-white" />
                          </td>
                          <td className="py-1 text-center">
                            <input type="number" value={team.g} onChange={(e) => handleUpdateStanding(team.id, 'g', e.target.value)} className="bg-zinc-900 border border-zinc-800 rounded w-12 py-1 text-center text-xs text-white" />
                          </td>
                          <td className="py-1 text-center">
                            <input type="number" value={team.e} onChange={(e) => handleUpdateStanding(team.id, 'e', e.target.value)} className="bg-zinc-900 border border-zinc-800 rounded w-12 py-1 text-center text-xs text-white" />
                          </td>
                          <td className="py-1 text-center">
                            <input type="number" value={team.p} onChange={(e) => handleUpdateStanding(team.id, 'p', e.target.value)} className="bg-zinc-900 border border-zinc-800 rounded w-12 py-1 text-center text-xs text-white" />
                          </td>
                          <td className="py-1 text-center font-black text-orange-500">{team.pts}</td>
                          <td className="py-1 text-right">
                            <button onClick={() => handleDeleteStanding(team.id)} className="text-red-500 hover:text-red-400 p-1"><Icons.Trash /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* --- TICKER DE MARCADORES DEPORTIVOS --- */}
      <div className="bg-zinc-950 border-b border-zinc-800 py-3 overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto px-4 flex gap-4 min-w-max">
          <div className="flex items-center gap-2 border-r border-zinc-800 pr-4">
            <Icons.Fire />
            <span className="text-xs font-black text-orange-500 tracking-wider uppercase">PARTIDOS EN VIVO:</span>
          </div>
          {matches.map((match) => (
            <div 
              key={match.id} 
              className="bg-zinc-900/80 px-4 py-2 rounded-xl border border-zinc-800/80 flex items-center gap-4 text-xs font-semibold relative overflow-hidden group"
            >
              {match.status === "En Vivo" && (
                <span className="absolute left-0 top-0 bottom-0 w-1 bg-green-500 animate-pulse"></span>
              )}
              <div className="flex flex-col">
                <span className="text-[9px] font-extrabold text-zinc-500 uppercase">{match.status} {match.detail && `• ${match.detail}`}</span>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-white font-bold">{match.teamA}</span>
                  <span className="bg-zinc-950 px-1.5 py-0.5 rounded text-orange-500 font-extrabold">{match.scoreA}</span>
                  <span className="text-zinc-600 font-black">-</span>
                  <span className="bg-zinc-950 px-1.5 py-0.5 rounded text-orange-500 font-extrabold">{match.scoreB}</span>
                  <span className="text-white font-bold">{match.teamB}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* VISTAS PÚBLICAS RECOGIENDO EL ESPÍRITU JUVENIL */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        
        {/* PESTAÑA: INICIO */}
        {activeTab === "inicio" && (
          <div className="space-y-12 animate-fade-in">
            
            {/* HERO SECTION DE ALTO IMPACTO */}
            <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border border-zinc-800 p-8 md:p-12 lg:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="absolute top-0 right-1/4 w-80 h-80 bg-orange-600/10 rounded-full blur-3xl -z-10"></div>
              <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-lime-600/5 rounded-full blur-3xl -z-10"></div>

              <div className="flex-1 space-y-6">
                <span className="inline-flex items-center gap-1.5 bg-orange-500/10 text-orange-400 font-black text-xs uppercase tracking-widest px-4 py-2 rounded-full border border-orange-500/20">
                  ⚡ ¡EL CANAL OFICIAL DEL DEPORTE MACHO!
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
                  {brand.heroTitle}
                </h1>
                <p className="text-zinc-400 text-sm md:text-base leading-relaxed max-w-xl">
                  {brand.heroSubtitle}
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <button 
                    onClick={() => setActiveTab("stream")}
                    className="bg-gradient-to-r from-orange-600 to-red-600 hover:opacity-90 text-white font-black px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition shadow-lg shadow-orange-600/30 flex items-center gap-2"
                  >
                    <Icons.Tv /> Conectarse al Streaming
                  </button>
                  <button 
                    onClick={() => setActiveTab("tienda")}
                    className="bg-zinc-800 hover:bg-zinc-700 text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider border border-zinc-700 transition"
                  >
                    Ver Merch Oficial
                  </button>
                </div>
              </div>

              {/* Caja de Partido Destacado de la Semana */}
              <div className="flex-1 relative w-full max-w-md">
                <div className="bg-zinc-900/90 rounded-2xl border-2 border-orange-600/50 p-6 shadow-2xl relative">
                  <div className="absolute top-0 right-6 transform -translate-y-1/2 bg-orange-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest">
                    RECOMENDADO
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-black text-zinc-500 uppercase">PRÓXIMO DERBI HISTÓRICO</span>
                    <span className="bg-lime-500/20 text-lime-400 text-[10px] font-extrabold px-2 py-0.5 rounded">FÚTBOL LIGA 1</span>
                  </div>
                  <div className="flex justify-around items-center py-4">
                    <div className="text-center">
                      <span className="text-5xl">🦁</span>
                      <p className="font-extrabold text-sm mt-2 text-white">FBC Melgar</p>
                      <span className="text-xs text-zinc-500">Arequipa</span>
                    </div>
                    <div className="text-center">
                      <span className="text-2xl font-black text-zinc-600">VS</span>
                    </div>
                    <div className="text-center">
                      <span className="text-5xl">🇵🇪</span>
                      <p className="font-extrabold text-sm mt-2 text-white">Alianza Lima</p>
                      <span className="text-xs text-zinc-500">Lima</span>
                    </div>
                  </div>
                  <div className="bg-zinc-950 p-3 rounded-xl text-center border border-zinc-800 mt-4">
                    <p className="text-xs text-zinc-400">La transmisión arranca <strong className="text-orange-500">hoy 19:30 PM</strong> en señal abierta.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* SECCIÓN JUVENIL DE REDES SOCIALES Y CARNET DE SOCIOS */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Tarjeta de Comunidad de Discord y Redes */}
              <div className="lg:col-span-2 bg-zinc-900 rounded-3xl p-6 border border-zinc-800 space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-black text-white uppercase tracking-tight flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-orange-500 live-pulse"></span> @CadenaDeportivaDelSur en TikTok
                  </h3>
                  <a href={`https://wa.me/51${brand.phone}`} target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:text-orange-400 text-xs font-bold uppercase">Únete al grupo WhatsApp »</a>
                </div>
                
                {/* Videos Simulado Deportista */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800 hover:border-zinc-700 transition">
                    <div className="aspect-video bg-gradient-to-tr from-orange-600/20 to-zinc-950 rounded-xl mb-3 flex items-center justify-center relative overflow-hidden">
                      <span className="text-4xl">⚽</span>
                      <div className="absolute bottom-2 left-2 bg-black/60 px-2 py-0.5 rounded text-[10px] font-bold text-white">2.5K Views</div>
                    </div>
                    <h4 className="font-bold text-sm text-white truncate">¡El gol de chalaca que rompió la Liga de Arequipa!</h4>
                    <p className="text-xs text-zinc-500 mt-1">#Melgar #Arequipa #GolazosDeLaSemana</p>
                  </div>
                  <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800 hover:border-zinc-700 transition">
                    <div className="aspect-video bg-gradient-to-tr from-lime-600/20 to-zinc-950 rounded-xl mb-3 flex items-center justify-center relative overflow-hidden">
                      <span className="text-4xl">🏀</span>
                      <div className="absolute bottom-2 left-2 bg-black/60 px-2 py-0.5 rounded text-[10px] font-bold text-white">1.8K Views</div>
                    </div>
                    <h4 className="font-bold text-sm text-white truncate">¡Faraday Arequipa se corona campeón del Sur!</h4>
                    <p className="text-xs text-zinc-500 mt-1">#BasquetPeru #FaradayCampeon #TacnaVsAqp</p>
                  </div>
                </div>
              </div>

              {/* Generador de Credenciales para Hinchas */}
              <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800 space-y-4">
                <div className="border-b border-zinc-800 pb-2">
                  <h3 className="text-lg font-black text-white uppercase tracking-tight">E-Carnet de Socio</h3>
                  <p className="text-xs text-zinc-500">Saca tu carnet digital totalmente gratis y reclama descuentos.</p>
                </div>

                {!generatedCard ? (
                  <form onSubmit={handleGenerateCard} className="space-y-4 pt-2">
                    <div>
                      <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Tu Nombre de Hincha</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Ej: Daniel Mamani" 
                        value={memberName}
                        onChange={(e) => setMemberName(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Tu Equipo de Corazón</label>
                      <select 
                        value={memberTeam}
                        onChange={(e) => setMemberTeam(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
                      >
                        {standings.map(s => (
                          <option key={s.id} value={s.team}>{s.team}</option>
                        ))}
                      </select>
                    </div>
                    <button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-orange-600 to-amber-500 text-white font-extrabold py-3.5 rounded-xl text-xs uppercase tracking-wider hover:opacity-90 transition shadow-lg"
                    >
                      Generar Credencial Sur
                    </button>
                  </form>
                ) : (
                  <div className="space-y-4 pt-2 animate-fade-in">
                    <div className="bg-gradient-to-br from-zinc-900 via-zinc-950 to-black rounded-2xl border-2 border-lime-500 p-5 relative overflow-hidden shadow-2xl">
                      <div className="absolute right-0 bottom-0 opacity-10 text-9xl font-black">S</div>
                      <div className="flex justify-between items-start border-b border-zinc-800 pb-3 mb-3">
                        <div>
                          <h4 className="text-[10px] font-black text-lime-400 tracking-wider">HINCHA OFICIAL</h4>
                          <span className="text-xs text-white font-bold">{brand.name}</span>
                        </div>
                        <span className="bg-lime-500 text-black text-[9px] font-black px-1.5 py-0.5 rounded">PLATINUM</span>
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <div>
                          <span className="text-[9px] text-zinc-500 block uppercase">Miembro Hinchada</span>
                          <span className="text-sm font-bold text-white tracking-wide">{generatedCard.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <div>
                            <span className="text-[9px] text-zinc-500 block uppercase">Mi Equipo</span>
                            <span className="text-xs font-bold text-orange-400">{generatedCard.team}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-[9px] text-zinc-500 block uppercase">Código Hincha</span>
                            <span className="text-xs font-bold text-zinc-300">#SD-{generatedCard.id}</span>
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-zinc-800 pt-2 flex justify-between items-center text-[9px] text-zinc-500">
                        <span>Emisión: {generatedCard.date}</span>
                        <span className="font-bold text-lime-500">✓ VIP ACTIVO</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => setGeneratedCard(null)}
                      className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold py-2 rounded-xl text-xs transition"
                    >
                      Crear Otro Carnet
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* PESTAÑA: MULTIMEDIA / TRANSMISIÓN */}
        {activeTab === "stream" && (
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-zinc-800 pb-4">
              <h2 className="text-2xl font-black text-white uppercase tracking-tight">Transmisiones Cadena del Sur</h2>
              <p className="text-sm text-zinc-400">Partidos oficiales de la Macro Región Sur. Interactúa, comenta y goza el deporte local.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              
              {/* Pantalla de Stream */}
              <div className="lg:col-span-3 space-y-4">
                <div className="aspect-video bg-black rounded-3xl border border-zinc-800 relative overflow-hidden flex flex-col justify-between shadow-2xl">
                  
                  {!isStreaming ? (
                    <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 flex flex-col items-center justify-center p-6 text-center space-y-4">
                      <span className="text-6xl animate-bounce">📺</span>
                      <h3 className="text-xl font-bold text-white">¿Listos para prender la señal?</h3>
                      <p className="text-xs text-zinc-400 max-w-sm">Conéctate a la cabina deportiva de Cadena Deportiva del Sur.</p>
                      <button 
                        onClick={() => setIsStreaming(true)}
                        className="bg-orange-600 hover:bg-orange-700 text-white font-extrabold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition shadow-md"
                      >
                        Sintonizar Canal En Vivo
                      </button>
                    </div>
                  ) : (
                    <div className="absolute inset-0 bg-zinc-900 flex flex-col justify-between">
                      {/* Cabecera del reproductor */}
                      <div className="bg-gradient-to-b from-black/80 to-transparent p-4 flex justify-between items-center z-10">
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-red-600 animate-ping"></span>
                          <span className="bg-red-600 text-white text-[9px] font-black px-2 py-0.5 rounded uppercase">VIVO - FULL HD</span>
                          <h4 className="text-xs font-bold text-white truncate max-w-xs">
                            Copa Macro-Región Sur: Melgar vs Cienciano
                          </h4>
                        </div>
                        <span className="text-[10px] text-zinc-400 bg-black/40 px-2 py-1 rounded">12.5k espectadores</span>
                      </div>

                      {/* Simulación de Juego */}
                      <div className="my-auto flex flex-col items-center justify-center text-center space-y-4 z-10 p-6">
                        <div className="w-16 h-16 rounded-full border-4 border-dashed border-orange-500 animate-spin flex items-center justify-center">
                          <span className="text-2xl">⚽</span>
                        </div>
                        <div>
                          <p className="text-lg font-black text-white">Transmitiendo desde el Estadio Monumental de la UNSA</p>
                          <p className="text-xs text-orange-400">Marcador en Vivo: FBC Melgar (2) - Cienciano (1)</p>
                          <p className="text-[10px] text-zinc-500 italic mt-2">Señal protegida. Anuncia con nosotros llamando al {brand.phone}</p>
                        </div>
                      </div>

                      {/* Controles inferiores del reproductor */}
                      <div className="bg-gradient-to-t from-black/80 to-transparent p-4 flex justify-between items-center z-10">
                        <div className="flex gap-2">
                          <button 
                            onClick={() => setIsStreaming(false)}
                            className="bg-zinc-800 hover:bg-zinc-700 text-white text-[10px] font-bold px-3 py-1.5 rounded"
                          >
                            Detener
                          </button>
                          <button className="bg-zinc-800 hover:bg-zinc-700 text-white text-[10px] font-bold px-3 py-1.5 rounded">
                            Audio: Relatos Oficiales Sur
                          </button>
                        </div>
                        <span className="text-[10px] text-lime-400 font-bold">#LaPasiónDelSur en Pantalla Completa</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-zinc-900 rounded-2xl p-4 border border-zinc-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h4 className="font-bold text-white">¿Quieres promocionar tu marca en nuestra señal?</h4>
                    <p className="text-xs text-zinc-400">Llega a miles de deportistas y fanáticos de Arequipa, Cusco, Tacna, Puno y Moquegua.</p>
                  </div>
                  <a 
                    href={`https://wa.me/51${brand.phone}?text=Hola!%20Deseo%20información%20sobre%20publicidad%20en%20Cadena%20Deportiva%20del%20Sur`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-lime-600 hover:bg-lime-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition shrink-0"
                  >
                    <Icons.Phone /> Cotizar Auspicio
                  </a>
                </div>
              </div>

              {/* Chat de la Tribuna Virtual */}
              <div className="bg-zinc-900 rounded-3xl border border-zinc-800 flex flex-col h-[400px] lg:h-auto">
                <div className="p-4 border-b border-zinc-800">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-orange-500">Tribuna Digital</h3>
                  <p className="text-[10px] text-zinc-500">Debate deportivo juvenil en tiempo real.</p>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-none">
                  {chatMessages.map((msg, index) => (
                    <div key={index} className="text-xs space-y-0.5 animate-slide-in">
                      <span className={`font-black ${msg.user === 'Tú' ? 'text-lime-400' : 'text-orange-400'}`}>
                        {msg.user}:
                      </span>
                      <p className="text-zinc-300 bg-zinc-950 p-2 rounded-lg border border-zinc-800/60 break-words">{msg.text}</p>
                    </div>
                  ))}
                </div>

                <form onSubmit={sendChatMessage} className="p-3 border-t border-zinc-800 flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Escribe tu mensaje en la tribuna..." 
                    value={newChatMessage}
                    onChange={(e) => setNewChatMessage(e.target.value)}
                    className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-orange-500"
                  />
                  <button 
                    type="submit" 
                    className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-3 py-2 rounded-lg text-xs transition"
                  >
                    Enviar
                  </button>
                </form>
              </div>

            </div>
          </div>
        )}

        {/* PESTAÑA: TIENDA OFICIAL DEPORTIVA */}
        {activeTab === "tienda" && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-zinc-800 pb-4 gap-4">
              <div>
                <h2 className="text-2xl font-black text-white uppercase tracking-tight">Merchandising del Sur</h2>
                <p className="text-sm text-zinc-400">Vístete de pasión con las prendas oficiales de los clubes locales más grandes.</p>
              </div>

              {/* Filtros de Categoría */}
              <div className="flex flex-wrap gap-1.5 bg-zinc-900 p-1 rounded-xl border border-zinc-800">
                {["Todos", "Camisetas", "Calzado", "Accesorios"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition ${categoryFilter === cat ? 'bg-orange-600 text-white' : 'text-zinc-400 hover:text-white'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid de Productos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products
                .filter(p => categoryFilter === "Todos" || p.category === categoryFilter)
                .map((product) => (
                  <div 
                    key={product.id} 
                    className="bg-zinc-900 rounded-3xl p-5 border border-zinc-800 hover:border-zinc-700/60 transition duration-300 flex flex-col justify-between group relative"
                  >
                    <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
                      {product.isFeatured && (
                        <span className="bg-orange-600 text-white text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full shadow-md">
                          Destacado
                        </span>
                      )}
                      {product.stock <= 5 && (
                        <span className="bg-red-600 text-white text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full animate-pulse shadow-md">
                          Pocos Items!
                        </span>
                      )}
                    </div>

                    <div className="bg-zinc-950 rounded-2xl h-48 flex items-center justify-center border border-zinc-800/80 mb-4 relative overflow-hidden group-hover:scale-[1.02] transition duration-300">
                      <span className="text-7xl select-none group-hover:rotate-6 transition duration-300">
                        {product.emoji || "🏆"}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <span className="text-[10px] text-lime-400 font-extrabold uppercase tracking-widest">
                          {product.category}
                        </span>
                        <h3 className="font-extrabold text-white text-base group-hover:text-orange-400 transition">
                          {product.name}
                        </h3>
                      </div>

                      <div className="flex justify-between items-center pt-2 border-t border-zinc-800/50">
                        <div>
                          <span className="text-zinc-500 text-[10px] block font-bold uppercase">PRECIO COPA</span>
                          <span className="text-xl font-black text-white">S/. {product.price.toFixed(2)}</span>
                        </div>
                        <button 
                          onClick={() => addToCart(product)}
                          disabled={product.stock === 0}
                          className={`px-4 py-2.5 rounded-xl font-bold text-xs transition uppercase ${product.stock === 0 ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' : 'bg-orange-600 hover:bg-orange-700 text-white'}`}
                        >
                          {product.stock === 0 ? "Agotado" : "Llevar"}
                        </button>
                      </div>
                    </div>
                  </div>
              ))}
            </div>
          </div>
        )}

        {/* PESTAÑA: TABLA DE POSICIONES */}
        {activeTab === "posiciones" && (
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-zinc-800 pb-4">
              <h2 className="text-2xl font-black text-white uppercase tracking-tight">Tabla General de Clasificación</h2>
              <p className="text-sm text-zinc-400">Estadísticas y puntaje en tiempo real de los clubes en competencia.</p>
            </div>

            <div className="bg-zinc-900 rounded-3xl border border-zinc-800 overflow-hidden shadow-2xl">
              <div className="p-5 bg-zinc-950 border-b border-zinc-800 flex justify-between items-center">
                <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">Campeonato de Clausura 2026</span>
                <span className="text-xs font-semibold text-zinc-500">Actualizado hace instantes</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-zinc-300 min-w-[500px]">
                  <thead className="text-xs uppercase font-extrabold text-zinc-500 bg-zinc-950/40 border-b border-zinc-800">
                    <tr>
                      <th className="py-4 px-6 text-center w-16">Pos</th>
                      <th className="py-4 px-4">Club</th>
                      <th className="py-4 px-4 text-center">PJ</th>
                      <th className="py-4 px-4 text-center">G</th>
                      <th className="py-4 px-4 text-center">E</th>
                      <th className="py-4 px-4 text-center">P</th>
                      <th className="py-4 px-6 text-center text-orange-500">PTS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/80">
                    {[...standings].sort((a, b) => b.pts - a.pts).map((team, index) => (
                      <tr key={team.id} className="hover:bg-zinc-800/30 transition">
                        <td className="py-4 px-6 text-center font-black text-sm">
                          <span className={`inline-flex items-center justify-center h-6 w-6 rounded-full text-xs ${index === 0 ? 'bg-amber-500 text-black font-extrabold shadow' : 'text-zinc-500'}`}>
                            {index + 1}
                          </span>
                        </td>
                        <td className="py-4 px-4 font-extrabold text-white">
                          <div className="flex items-center gap-2">
                            <span>{team.team}</span>
                            {index === 0 && <span className="text-[10px] bg-amber-500/10 text-amber-500 px-1.5 py-0.5 rounded font-black">LÍDER</span>}
                          </div>
                        </td>
                        <td className="py-4 px-4 text-center">{team.pj}</td>
                        <td className="py-4 px-4 text-center text-zinc-400">{team.g}</td>
                        <td className="py-4 px-4 text-center text-zinc-400">{team.e}</td>
                        <td className="py-4 px-4 text-center text-zinc-400">{team.p}</td>
                        <td className="py-4 px-6 text-center font-black text-orange-500 text-base">{team.pts}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* CARRITO DE COMPRAS - CON WHATSAPP EN RUTEO DIRECTO */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex justify-end animate-fade-in">
          <div className="bg-zinc-900 border-l border-zinc-800 w-full max-w-md h-full flex flex-col justify-between shadow-2xl">
            
            <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
              <h3 className="text-lg font-black text-white uppercase tracking-tight">🛒 Tu Pedido Oficial</h3>
              <button onClick={() => setIsCartOpen(false)} className="text-zinc-400 hover:text-white font-bold text-2xl">×</button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-3">
                  <span className="text-5xl">🛍️</span>
                  <p className="text-zinc-400 text-sm font-semibold">Tu carrito está esperando por tu pasión.</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800 flex justify-between items-center gap-3">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{item.emoji}</span>
                      <div>
                        <h4 className="font-bold text-white text-sm truncate max-w-[180px]">{item.name}</h4>
                        <span className="text-xs text-orange-500 font-bold">S/. {item.price.toFixed(2)} x {item.qty}</span>
                      </div>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-400 text-xs font-bold">Remover</button>
                  </div>
                ))
              )}
            </div>

            {/* Enrutamiento Directo a WhatsApp 936044988 */}
            <div className="p-6 border-t border-zinc-800 space-y-4 bg-zinc-950">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-zinc-400 uppercase">Total a Pagar</span>
                <span className="text-xl font-black text-white">S/. {getCartTotal()}</span>
              </div>
              <p className="text-[10px] text-zinc-500">
                Al hacer clic, se generará la orden y se abrirá el chat con el WhatsApp de la cadena (**{brand.phone}**) para que termines tu pago de forma instantánea.
              </p>
              
              <a 
                href={`https://wa.me/51${brand.phone}?text=Hola%20${encodeURIComponent(brand.name)}!%20Deseo%20hacer%20este%20pedido%20deportivo:%20${encodeURIComponent(cart.map(i => `${i.name} (Cant: ${i.qty})`).join(', '))}%20por%20un%20total%20de%20S/.%20${getCartTotal()}`}
                target="_blank" 
                rel="noopener noreferrer"
                onClick={clearCart}
                className={`w-full text-center block bg-lime-500 hover:bg-lime-400 text-black font-extrabold py-3.5 rounded-xl text-xs uppercase tracking-wider transition ${cart.length === 0 ? 'opacity-50 pointer-events-none' : ''}`}
              >
                Comprar por WhatsApp 📲
              </a>
            </div>

          </div>
        </div>
      )}

      {/* MODAL DE CONTRASEÑA SECRETA DE ADMINISTRADOR */}
      {showPinModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl w-full max-w-xs text-center space-y-4">
            <div className="p-3 bg-orange-600/15 text-orange-500 rounded-full inline-block">
              <Icons.Lock />
            </div>
            <h3 className="font-black text-white uppercase tracking-tight">Acceso Privado</h3>
            <p className="text-xs text-zinc-400">Ingresa el PIN de seguridad de tu cadena para habilitar el panel de edición visual.</p>
            
            <form onSubmit={handlePinSubmit} className="space-y-3">
              <input 
                type="password" 
                maxLength="4"
                placeholder="PIN" 
                value={enteredPin}
                onChange={(e) => setEnteredPin(e.target.value.replace(/[^0-9]/g, ''))}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 text-center text-lg text-white font-bold tracking-widest focus:outline-none focus:border-orange-500"
              />
              {pinError && <p className="text-[10px] text-red-500 font-bold">{pinError}</p>}
              <div className="flex gap-2">
                <button 
                  type="button"
                  onClick={() => { setShowPinModal(false); setPinError(""); setEnteredPin(""); }}
                  className="w-1/2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold py-2 rounded-xl text-xs"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="w-1/2 bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 rounded-xl text-xs"
                >
                  Desbloquear
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FOOTER GENERAL */}
      <footer className="border-t border-zinc-800 bg-zinc-950 py-12 text-center text-zinc-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 space-y-4">
          <div className="flex items-center justify-center gap-3">
            <span className="text-lg text-white font-black">{brand.name}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500"></span>
            <span className="text-orange-500 font-bold uppercase tracking-widest text-[9px]">Sede Central Sur</span>
          </div>
          <p className="max-w-md mx-auto leading-relaxed text-zinc-500">
            {brand.slogan} © 2026. Todos los derechos reservados.
          </p>
          <div className="flex justify-center items-center gap-4 text-[10px] font-bold uppercase text-zinc-400">
            <span className="cursor-pointer hover:text-white" onClick={() => setActiveTab("inicio")}>Inicio</span>
            <span>•</span>
            <span className="cursor-pointer hover:text-white" onClick={() => setActiveTab("tienda")}>Tienda</span>
            <span>•</span>
            <span className="cursor-pointer hover:text-white" onClick={() => setActiveTab("posiciones")}>Posiciones</span>
            <span>•</span>
            {/* BOTÓN SECRETO EN FORMA DE CANDADO PARA ACCEDER AL PANEL CMS */}
            <button 
              onClick={() => setShowPinModal(true)} 
              className="text-zinc-600 hover:text-orange-500 transition-all p-1"
              title="Acceso Administrador Secreto"
            >
              <Icons.Lock />
            </button>
          </div>
        </div>
      </footer>

    </div>
  );
}