import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Sparkles, 
  Flame, 
  Layers, 
  Heart, 
  ArrowRight, 
  Check, 
  Menu, 
  X, 
  Clock, 
  ShieldCheck, 
  Award, 
  MessageSquare,
  Gift,
  ChevronRight,
  Info,
  Calendar
} from 'lucide-react';

// Base de Datos de Productos de la Panadería
const PRODUCTOS = [
  {
    id: 1,
    nombre: 'Hogaza de Masa Madre Clásica',
    categoria: 'masa-madre',
    descripcion: 'Nuestra firma. Elaborada con harina orgánica de trigo, 36 horas de fermentación lenta y una corteza crujiente caramelizada.',
    precio: 6.50,
    imagen: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=600',
    etiquetas: ['100% Masa Madre', 'Orgánico', 'Bajo Índice Glucémico'],
    tiempoPreparacion: '36 horas'
  },
  {
    id: 2,
    nombre: 'Croissant de Mantequilla de Normandía',
    categoria: 'dulce',
    descripcion: 'Hojaldre perfecto con capas infinitas de pura mantequilla francesa, crujiente por fuera y sumamente tierno por dentro.',
    precio: 3.20,
    imagen: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600',
    etiquetas: ['Hojaldre Francés', 'Fresco Diario'],
    tiempoPreparacion: '12 horas'
  },
  {
    id: 3,
    nombre: 'Baguette Rústica de Centeno',
    categoria: 'masa-madre',
    descripcion: 'Baguette tradicional con un toque de centeno integral que le aporta matices terrosos y una miga con alveolos perfectos.',
    precio: 2.80,
    imagen: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600',
    etiquetas: ['Masa Madre', 'Centeno'],
    tiempoPreparacion: '24 horas'
  },
  {
    id: 4,
    nombre: 'Babka de Chocolate Belga y Avellanas',
    categoria: 'dulce',
    descripcion: 'Pan dulce trenzado de origen judío, relleno generosamente con crema de cacao belga premium y trozos crujientes de avellana tostada.',
    precio: 8.90,
    imagen: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&q=80&w=600',
    etiquetas: ['Chocolate Belga', 'Ideal para Compartir'],
    tiempoPreparacion: '18 horas'
  },
  {
    id: 5,
    nombre: 'Hogaza de Cinco Semillas Ancestrales',
    categoria: 'integral',
    descripcion: 'Nutritiva masa enriquecida con chía, lino, sésamo tostado, calabaza y girasol, aportando una textura crujiente y ácidos grasos saludables.',
    precio: 7.20,
    imagen: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&q=80&w=600',
    etiquetas: ['Fibra Alta', 'Semillas Orgánicas', 'Masa Madre'],
    tiempoPreparacion: '30 horas'
  },
  {
    id: 6,
    nombre: 'Focaccia de Romero Fresh & Sal de Escamas',
    categoria: 'especialidades',
    descripcion: 'Focaccia italiana de alta hidratación rociada con aceite de oliva virgen extra de primera prensa, romero fresco del huerto y sal marina pura.',
    precio: 5.90,
    imagen: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&q=80&w=600',
    etiquetas: ['Aceite de Oliva VE', 'Tradición Italiana'],
    tiempoPreparacion: '16 horas'
  }
];

export default function App() {
  const [vista, setVista] = useState('inicio'); // inicio, catalogo, taller, club, carrito
  const [carrito, setCarrito] = useState([]);
  const [filtroCategoria, setFiltroCategoria] = useState('todos');
  const [notificacion, setNotificacion] = useState(null);
  const [menuMovilAbierto, setMenuMovilAbierto] = useState(false);

  // Estados del Taller de Pan Personalizado
  const [harina, setHarina] = useState('trigo-blanco');
  const [hidratacion, setHidratacion] = useState('alta');
  const [extras, setExtras] = useState([]);
  const [panPersonalizadoNombre, setPanPersonalizadoNombre] = useState('Mi Creación Única');

  // Funciones de Carrito
  const agregarAlCarrito = (producto, cantidad = 1) => {
    const itemExistente = carrito.find(item => item.id === producto.id);
    if (itemExistente) {
      setCarrito(carrito.map(item => 
        item.id === producto.id ? { ...item, cantidad: item.cantidad + cantidad } : item
      ));
    } else {
      setCarrito([...carrito, { ...producto, cantidad }]);
    }
    mostrarNotificacion(`¡${producto.nombre} agregado al carrito!`);
  };

  const eliminarDelCarrito = (id) => {
    setCarrito(carrito.filter(item => item.id !== id));
  };

  const actualizarCantidad = (id, delta) => {
    setCarrito(carrito.map(item => {
      if (item.id === id) {
        const nuevaCantidad = item.cantidad + delta;
        return nuevaCantidad > 0 ? { ...item, cantidad: nuevaCantidad } : item;
      }
      return item;
    }));
  };

  const vaciarCarrito = () => {
    setCarrito([]);
    mostrarNotificacion('¡Pedido simulado con éxito! Gracias por apoyar Masa Madre.');
    setVista('inicio');
  };

  const mostrarNotificacion = (msg) => {
    setNotificacion(msg);
    setTimeout(() => setNotificacion(null), 3000);
  };

  // Agregar pan personalizado al carrito
  const agregarPanPersonalizado = () => {
    const precioBase = 8.00 + (extras.length * 0.90);
    const nuevoPan = {
      id: Date.now(), // ID único temporal
      nombre: panPersonalizadoNombre || 'Pan Taller de Masa Madre',
      precio: precioBase,
      imagen: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=600',
      descripcion: `Harina: ${harina.toUpperCase()} | Hidratación: ${hidratacion.toUpperCase()} | Extras: ${extras.length > 0 ? extras.join(', ') : 'Ninguno'}.`,
      tiempoPreparacion: '48 horas (Elaboración Especial)'
    };
    agregarAlCarrito(nuevoPan, 1);
    setVista('catalogo');
  };

  // Manejar adición de ingredientes extra en el personalizador
  const toggleExtra = (ingrediente) => {
    if (extras.includes(ingrediente)) {
      setExtras(extras.filter(e => e !== ingrediente));
    } else {
      setExtras([...extras, ingrediente]);
    }
  };

  const totalCarrito = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2C1B18] font-sans selection:bg-[#E6CCB2] flex flex-col justify-between">
      
      {/* Notificación de Acción */}
      {notificacion && (
        <div className="fixed top-24 right-5 z-50 bg-[#4A3B32] text-white px-6 py-3 rounded-lg shadow-2xl border border-[#D4A373] flex items-center gap-2 animate-bounce">
          <Sparkles className="text-[#D4A373] w-5 h-5" />
          <span className="text-sm font-medium">{notificacion}</span>
        </div>
      )}

      {/* HEADER / NAVEGACIÓN */}
      <header className="sticky top-0 z-40 bg-[#FAF6F0]/90 backdrop-blur-md border-b border-[#E6CCB2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setVista('inicio')}>
            <span className="p-2.5 bg-[#4A3B32] text-[#FAF6F0] rounded-full shadow-md">
              <Flame className="w-6 h-6 text-[#D4A373]" />
            </span>
            <div>
              <h1 className="text-xl font-extrabold tracking-wider text-[#2C1B18] uppercase">Masa Madre</h1>
              <p className="text-[10px] tracking-widest text-[#D4A373] uppercase font-bold">Panadería Boutique Digital</p>
            </div>
          </div>

          {/* Menú Desktop */}
          <nav className="hidden md:flex items-center gap-8 font-semibold text-sm">
            <button 
              onClick={() => setVista('inicio')} 
              className={`hover:text-[#D4A373] transition-colors py-2 ${vista === 'inicio' ? 'text-[#D4A373] border-b-2 border-[#D4A373]' : 'text-[#4A3B32]'}`}
            >
              Inicio
            </button>
            <button 
              onClick={() => setVista('catalogo')} 
              className={`hover:text-[#D4A373] transition-colors py-2 ${vista === 'catalogo' ? 'text-[#D4A373] border-b-2 border-[#D4A373]' : 'text-[#4A3B32]'}`}
            >
              Catálogo Boutique
            </button>
            <button 
              onClick={() => setVista('taller')} 
              className={`hover:text-[#D4A373] transition-colors py-2 flex items-center gap-1.5 ${vista === 'taller' ? 'text-[#D4A373] border-b-2 border-[#D4A373]' : 'text-[#4A3B32]'}`}
            >
              <Sparkles className="w-4 h-4 text-[#D4A373]" /> Taller de Pan
            </button>
            <button 
              onClick={() => setVista('club')} 
              className={`hover:text-[#D4A373] transition-colors py-2 ${vista === 'club' ? 'text-[#D4A373] border-b-2 border-[#D4A373]' : 'text-[#4A3B32]'}`}
            >
              Club de Panes
            </button>
          </nav>

          {/* Botón Carrito & Contacto */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setVista('carrito')}
              className="relative p-3 bg-white hover:bg-[#E6CCB2]/20 rounded-full border border-[#E6CCB2] transition-all duration-300 shadow-sm"
              aria-label="Ver Carrito"
            >
              <ShoppingBag className="w-5 h-5 text-[#4A3B32]" />
              {carrito.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D4A373] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md animate-pulse">
                  {carrito.reduce((acc, item) => acc + item.cantidad, 0)}
                </span>
              )}
            </button>

            {/* Menu Movil Trigger */}
            <button 
              onClick={() => setMenuMovilAbierto(!menuMovilAbierto)}
              className="md:hidden p-2 rounded-lg text-[#4A3B32]"
            >
              {menuMovilAbierto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Menú Móvil Desplegable */}
        {menuMovilAbierto && (
          <div className="md:hidden bg-[#FAF6F0] border-b border-[#E6CCB2] py-4 px-6 space-y-3 shadow-lg">
            <button 
              onClick={() => { setVista('inicio'); setMenuMovilAbierto(false); }} 
              className="block w-full text-left py-2 font-semibold text-[#4A3B32] hover:text-[#D4A373]"
            >
              Inicio
            </button>
            <button 
              onClick={() => { setVista('catalogo'); setMenuMovilAbierto(false); }} 
              className="block w-full text-left py-2 font-semibold text-[#4A3B32] hover:text-[#D4A373]"
            >
              Catálogo Boutique
            </button>
            <button 
              onClick={() => { setVista('taller'); setMenuMovilAbierto(false); }} 
              className="block w-full text-left py-2 font-semibold text-[#4A3B32] hover:text-[#D4A373] flex items-center gap-1"
            >
              <Sparkles className="w-4 h-4 text-[#D4A373]" /> Taller de Pan
            </button>
            <button 
              onClick={() => { setVista('club'); setMenuMovilAbierto(false); }} 
              className="block w-full text-left py-2 font-semibold text-[#4A3B32] hover:text-[#D4A373]"
            >
              Club de Panes
            </button>
          </div>
        )}
      </header>

      {/* CONTENIDO PRINCIPAL SEGÚN LA VISTA */}
      <main className="flex-grow">

        {/* VISTA 1: INICIO (LANDING PAGE) */}
        {vista === 'inicio' && (
          <div>
            {/* HERO SECTION */}
            <section className="relative bg-[#4A3B32] text-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
              {/* Fondo Decorativo */}
              <div className="absolute inset-0 opacity-15 mix-blend-overlay">
                <img 
                  src="https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&q=80&w=1200" 
                  alt="Taller de panadería de Masa Madre" 
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#D4A373]/20 text-[#D4A373] border border-[#D4A373]/30 uppercase tracking-widest">
                    <Sparkles className="w-3.5 h-3.5" /> Re-definiendo el Pan Artesano
                  </span>
                  <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                    El pan perfecto hecho a tu ritmo digital
                  </h2>
                  <p className="text-lg text-stone-300 max-w-xl">
                    Utilizamos harinas 100% orgánicas y fermentaciones lentas de más de 30 horas. Elige de nuestro catálogo exclusivo o diseña tu propia hogaza en nuestro laboratorio digital.
                  </p>
                  <div className="flex flex-wrap gap-4 pt-4">
                    <button 
                      onClick={() => setVista('catalogo')} 
                      className="px-8 py-4 bg-[#D4A373] hover:bg-[#c39262] text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center gap-2 text-base"
                    >
                      Explorar Catálogo <ChevronRight className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => setVista('taller')} 
                      className="px-8 py-4 bg-transparent hover:bg-white/10 text-white font-bold rounded-lg border border-white/30 transition-all flex items-center gap-2 text-base"
                    >
                      Diseña tu Pan en Vivo
                    </button>
                  </div>
                </div>

                {/* Imagen Destacada con Detalle de Calidad */}
                <div className="relative flex justify-center">
                  <div className="relative w-full max-w-md">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#4A3B32] via-transparent to-transparent z-10 rounded-2xl"></div>
                    <img 
                      src="https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=600" 
                      alt="Hogaza de Masa Madre Recién Horneada" 
                      className="rounded-2xl shadow-2xl object-cover w-full h-[400px] border border-[#D4A373]/40"
                    />
                    <div className="absolute bottom-6 left-6 right-6 z-20 bg-white/95 backdrop-blur-sm p-4 rounded-xl text-[#2C1B18] shadow-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-extrabold text-sm uppercase text-[#D4A373]">Suscripción Activa</span>
                        <span className="text-xs bg-[#4A3B32] text-white px-2 py-0.5 rounded-full font-bold">Masa Madre Club</span>
                      </div>
                      <p className="text-xs text-stone-600">Recibe una hogaza única cada semana directo a tu puerta.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* PROPUESTA DE VALOR / POR QUÉ ELEGIRNOS */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="text-[#D4A373] font-bold text-xs uppercase tracking-widest block mb-2">Compromiso de Excelencia</span>
                <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">El Secreto está en la Paciencia</h3>
                <p className="text-stone-600 mt-4 text-base">
                  Revolucionamos la compra de pan diario combinando la maestría panadera tradicional con la comodidad de tu smartphone.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Pilar 1 */}
                <div className="bg-white p-8 rounded-2xl border border-[#E6CCB2] shadow-sm hover:shadow-md transition-all space-y-4">
                  <div className="w-12 h-12 bg-[#FAF6F0] rounded-xl flex items-center justify-center text-[#D4A373]">
                    <Clock className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold">Fermentación de 36 horas</h4>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    Nuestra larga fermentación natural descompone el gluten y los fitatos de manera orgánica, logrando un pan sumamente digestivo y con un sabor incomparable.
                  </p>
                </div>
                {/* Pilar 2 */}
                <div className="bg-white p-8 rounded-2xl border border-[#E6CCB2] shadow-sm hover:shadow-md transition-all space-y-4">
                  <div className="w-12 h-12 bg-[#FAF6F0] rounded-xl flex items-center justify-center text-[#D4A373]">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold">Ingredientes 100% Orgánicos</h4>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    Trabajamos exclusivamente con molinos locales que nos proveen de harinas de piedra ecológicas libres de aditivos químicos o mejorantes industriales.
                  </p>
                </div>
                {/* Pilar 3 */}
                <div className="bg-white p-8 rounded-2xl border border-[#E6CCB2] shadow-sm hover:shadow-md transition-all space-y-4">
                  <div className="w-12 h-12 bg-[#FAF6F0] rounded-xl flex items-center justify-center text-[#D4A373]">
                    <Award className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold">Diseño Digital Exclusivo</h4>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    A través de nuestro Taller interactivo de panes, tú eliges la hidratación, las harinas base y los extras gourmet para un pan verdaderamente a tu gusto.
                  </p>
                </div>
              </div>
            </section>

            {/* DESTACADO: EL CLUB DE PAN */}
            <section className="bg-[#E6CCB2]/30 py-16 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto bg-[#4A3B32] text-[#FAF6F0] rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center space-y-6">
                  <span className="text-[#D4A373] text-sm uppercase tracking-widest font-extrabold flex items-center gap-2">
                    <Gift className="w-5 h-5" /> Regalo Exclusivo para Foodies
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                    ¿Te imaginas despertar con pan recién horneado cada semana?
                  </h3>
                  <p className="text-stone-300 text-sm leading-relaxed">
                    Únete a nuestro **Masa Madre Club**. Recibe en tu domicilio un lote seleccionado por nuestro maestro panadero con panes experimentales de centeno, espelta, nueces francesas o chocolate que no están a la venta general.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <span className="bg-[#D4A373] text-white p-1 rounded-full"><Check className="w-4 h-4" /></span>
                      <span>Envío totalmente gratis los días sábados</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="bg-[#D4A373] text-white p-1 rounded-full"><Check className="w-4 h-4" /></span>
                      <span>Mantequilla de autor de regalo en tu primer pedido</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="bg-[#D4A373] text-white p-1 rounded-full"><Check className="w-4 h-4" /></span>
                      <span>Pausa o cancela la suscripción con un solo clic</span>
                    </div>
                  </div>
                  <div className="pt-4">
                    <button 
                      onClick={() => setVista('club')}
                      className="px-6 py-3.5 bg-[#D4A373] hover:bg-[#c39262] text-white font-bold rounded-xl shadow-lg transition-all text-sm uppercase tracking-wider"
                    >
                      Descubrir Planes del Club
                    </button>
                  </div>
                </div>
                <div className="relative h-64 lg:h-auto min-h-[350px]">
                  <img 
                    src="https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&q=80&w=800" 
                    alt="Panadero artesanal amasando" 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
              </div>
            </section>

            {/* SECCIÓN DE RESEÑAS */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="text-[#D4A373] font-bold text-xs uppercase tracking-widest block mb-2">Comunidad Masa Madre</span>
                <h3 className="text-3xl font-extrabold tracking-tight">Lo que dicen los Amantes del Buen Pan</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-2xl border border-[#E6CCB2] shadow-sm flex flex-col justify-between">
                  <p className="text-stone-600 text-sm italic">
                    "Nunca había probado una masa madre tan ligera y con tanta personalidad. Desde que descubrí su panadería digital, no volví a comprar pan de supermercado. ¡Recomendadísimo!"
                  </p>
                  <div className="flex items-center gap-3 mt-6">
                    <div className="w-10 h-10 rounded-full bg-stone-200 overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" alt="Sofía Romero" />
                    </div>
                    <div>
                      <h5 className="font-bold text-sm">Sofía Romero</h5>
                      <span className="text-xs text-[#D4A373]">Socia Club desde 2025</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-[#E6CCB2] shadow-sm flex flex-col justify-between">
                  <p className="text-stone-600 text-sm italic">
                    "La herramienta del Taller de Pan es fantástica. Pude pedir un pan integral con lino y semillas de girasol, exactamente como a mí me gusta. Llegó fresco y con un aroma espectacular."
                  </p>
                  <div className="flex items-center gap-3 mt-6">
                    <div className="w-10 h-10 rounded-full bg-stone-200 overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150" alt="Carlos Valenzuela" />
                    </div>
                    <div>
                      <h5 className="font-bold text-sm">Carlos Valenzuela</h5>
                      <span className="text-xs text-[#D4A373]">Cliente Frecuente</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-[#E6CCB2] shadow-sm flex flex-col justify-between">
                  <p className="text-stone-600 text-sm italic">
                    "Los croissants de mantequilla de Normandía son una obra de arte. El hojaldrado es sencillamente perfecto y te transporta directamente a las mejores boulangeries de París."
                  </p>
                  <div className="flex items-center gap-3 mt-6">
                    <div className="w-10 h-10 rounded-full bg-stone-200 overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150" alt="Helena Moreno" />
                    </div>
                    <div>
                      <h5 className="font-bold text-sm">Helena Moreno</h5>
                      <span className="text-xs text-[#D4A373]">Crítica de Gastronomía</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* VISTA 2: CATÁLOGO BOUTIQUE */}
        {vista === 'catalogo' && (
          <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl font-extrabold text-[#2C1B18] tracking-tight sm:text-4xl">Nuestro Catálogo Exclusivo</h2>
              <p className="text-stone-600 mt-3 text-base">
                Panes horneados a diario, de producción limitada para asegurar la máxima calidad posible.
              </p>
            </div>

            {/* Filtros de Categoría */}
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {['todos', 'masa-madre', 'dulce', 'integral', 'especialidades'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFiltroCategoria(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-bold border transition-all uppercase tracking-wider ${
                    filtroCategoria === cat 
                      ? 'bg-[#4A3B32] text-white border-[#4A3B32] shadow-md' 
                      : 'bg-white text-[#4A3B32] border-[#E6CCB2] hover:bg-[#E6CCB2]/20'
                  }`}
                >
                  {cat.replace('-', ' ')}
                </button>
              ))}
            </div>

            {/* Listado de Productos */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PRODUCTOS.filter(p => filtroCategoria === 'todos' || p.categoria === filtroCategoria).map((producto) => (
                <div key={producto.id} className="bg-white rounded-2xl overflow-hidden border border-[#E6CCB2] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                  <div className="relative overflow-hidden h-64">
                    <img 
                      src={producto.imagen} 
                      alt={producto.nombre} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                      {producto.etiquetas.map((tag, i) => (
                        <span key={i} className="bg-white/95 text-[#4A3B32] text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-extrabold group-hover:text-[#D4A373] transition-colors">{producto.nombre}</h3>
                        <span className="text-xl font-black text-[#D4A373]">${producto.precio.toFixed(2)}</span>
                      </div>
                      <p className="text-stone-600 text-sm leading-relaxed">{producto.descripcion}</p>
                    </div>

                    <div className="pt-4 border-t border-[#FAF6F0] flex items-center justify-between text-xs text-stone-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#D4A373]" /> Fermentación: {producto.tiempoPreparacion}
                      </span>
                      <button 
                        onClick={() => agregarAlCarrito(producto)}
                        className="px-4 py-2 bg-[#4A3B32] hover:bg-[#D4A373] text-white font-bold rounded-lg transition-colors shadow-md text-xs flex items-center gap-1.5"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" /> Agregar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* VISTA 3: TALLER DE PAN PERSONALIZADO */}
        {vista === 'taller' && (
          <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#D4A373]/20 text-[#D4A373] border border-[#D4A373]/30 uppercase tracking-widest mb-3">
                <Sparkles className="w-3.5 h-3.5" /> Experiencia Interactiva
              </span>
              <h2 className="text-3xl font-extrabold text-[#2C1B18] tracking-tight sm:text-4xl">Taller de Pan de Masa Madre</h2>
              <p className="text-stone-600 mt-2 text-base">
                Conviértete en artesano. Diseña paso a paso tu propia hogaza de masa madre y la hornearemos especialmente para ti en nuestro próximo lote rústico.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white p-6 sm:p-8 rounded-3xl border border-[#E6CCB2] shadow-xl">
              
              {/* Opciones del Diseñador */}
              <div className="lg:col-span-7 space-y-8">
                
                {/* Paso 1: Harina Base */}
                <div>
                  <label className="block text-sm font-extrabold uppercase tracking-wider text-[#4A3B32] mb-3">
                    Paso 1: Selecciona la Harina Base
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: 'trigo-blanco', nombre: 'Trigo Blanco Eco', desc: 'Sabor suave, alveolos grandes' },
                      { id: 'centeno-integral', nombre: 'Centeno Rústico', desc: 'Miga densa, toques de frutos secos' },
                      { id: 'espelta-ancestral', nombre: 'Espelta Orgánica', desc: 'Fácil digestión, sabor ancestral' }
                    ].map((h) => (
                      <button
                        key={h.id}
                        onClick={() => setHarina(h.id)}
                        className={`p-4 rounded-xl text-left border-2 transition-all ${
                          harina === h.id 
                            ? 'border-[#D4A373] bg-[#FAF6F0] shadow-md' 
                            : 'border-stone-100 bg-white hover:border-[#E6CCB2]'
                        }`}
                      >
                        <h4 className="font-extrabold text-sm">{h.nombre}</h4>
                        <p className="text-xs text-stone-500 mt-1">{h.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Paso 2: Porcentaje de Hidratación */}
                <div>
                  <label className="block text-sm font-extrabold uppercase tracking-wider text-[#4A3B32] mb-3">
                    Paso 2: Porcentaje de Hidratación
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: 'media', nombre: 'Hidratación 70%', desc: 'Miga tierna y corteza dorada clásica' },
                      { id: 'alta', nombre: 'Hidratación 85%', desc: 'Alveolos gigantes, humedad óptima' },
                      { id: 'super-alta', nombre: 'Hidratación 95%', desc: 'Para paladares expertos (Pan de Cristal)' }
                    ].map((h) => (
                      <button
                        key={h.id}
                        onClick={() => setHidratacion(h.id)}
                        className={`p-4 rounded-xl text-left border-2 transition-all ${
                          hidratacion === h.id 
                            ? 'border-[#D4A373] bg-[#FAF6F0] shadow-md' 
                            : 'border-stone-100 bg-white hover:border-[#E6CCB2]'
                        }`}
                      >
                        <h4 className="font-extrabold text-sm">{h.nombre}</h4>
                        <p className="text-xs text-stone-500 mt-1">{h.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Paso 3: Extras Gourmet */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="block text-sm font-extrabold uppercase tracking-wider text-[#4A3B32]">
                      Paso 3: Incorpora Semillas & Sabores (+$0.90 c/u)
                    </label>
                    <span className="text-xs text-stone-400">Máximo 3</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      'Nueces de Pecán', 'Arándanos Deshidratados', 'Queso Azul Desmenuzado', 
                      'Ajo Confitado', 'Romero Fresco', 'Pepitas de Chocolate', 
                      'Mix 5 Semillas', 'Cebolla Caramelizada'
                    ].map((e) => {
                      const seleccionado = extras.includes(e);
                      return (
                        <button
                          key={e}
                          onClick={() => toggleExtra(e)}
                          className={`p-3 rounded-lg text-center border text-xs font-semibold transition-all ${
                            seleccionado 
                              ? 'bg-[#4A3B32] text-white border-[#4A3B32]' 
                              : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
                          }`}
                        >
                          {e}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Paso 4: Ponle nombre a tu obra */}
                <div>
                  <label className="block text-sm font-extrabold uppercase tracking-wider text-[#4A3B32] mb-2">
                    Paso 4: Bautiza tu Pan de Autor
                  </label>
                  <input 
                    type="text" 
                    value={panPersonalizadoNombre}
                    onChange={(e) => setPanPersonalizadoNombre(e.target.value)}
                    placeholder="Ej. Hogaza Ancestral de la Abuela"
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-stone-50 text-[#2C1B18] font-bold focus:ring-2 focus:ring-[#D4A373] outline-none transition-all"
                  />
                </div>
              </div>

              {/* Vista Previa del Pan Diseñado */}
              <div className="lg:col-span-5 bg-[#FAF6F0] rounded-2xl p-6 flex flex-col justify-between border border-[#E6CCB2]/70">
                <div className="space-y-6">
                  <div className="text-center pb-4 border-b border-[#E6CCB2]/50">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-[#D4A373]">Vista Previa Digital</span>
                    <h3 className="text-2xl font-black mt-1 text-[#4A3B32]">
                      {panPersonalizadoNombre || 'Tu Pan Sin Nombre'}
                    </h3>
                  </div>

                  {/* Ilustración de Pan Dinámica */}
                  <div className="relative py-8 flex justify-center items-center">
                    <div className="w-48 h-32 bg-[#E6CCB2] rounded-full shadow-lg relative flex items-center justify-center border-4 border-[#D4A373] overflow-hidden">
                      {/* Efecto de Corteza */}
                      <div className="absolute top-3 w-40 h-1 bg-[#4A3B32]/30 rounded-full blur-xs"></div>
                      <div className="absolute top-6 w-36 h-1.5 bg-[#4A3B32]/20 rounded-full"></div>
                      
                      {/* Representación visual de extras */}
                      {extras.length > 0 && (
                        <div className="absolute inset-0 p-4 grid grid-cols-4 gap-1.5 opacity-80">
                          {extras.map((_, i) => (
                            <div key={i} className="w-2.5 h-2.5 bg-[#4A3B32] rounded-full mx-auto self-center"></div>
                          ))}
                        </div>
                      )}
                      
                      <span className="absolute bottom-3 text-[10px] text-white font-extrabold uppercase bg-[#4A3B32] px-2 py-0.5 rounded">
                        {harina.split('-')[0].toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {/* Resumen de Ficha Técnica */}
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between border-b border-[#E6CCB2]/20 py-1">
                      <span className="text-stone-500 font-medium">Harina Base:</span>
                      <span className="font-bold text-[#4A3B32] capitalize">{harina.replace('-', ' ')}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#E6CCB2]/20 py-1">
                      <span className="text-stone-500 font-medium">Hidratación de Masa:</span>
                      <span className="font-bold text-[#4A3B32] capitalize">{hidratacion}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#E6CCB2]/20 py-1">
                      <span className="text-stone-500 font-medium">Agregados Gourmet:</span>
                      <span className="font-bold text-[#4A3B32] max-w-[200px] text-right">
                        {extras.length > 0 ? extras.join(', ') : 'Puro Masa Madre'}
                      </span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-stone-500 font-medium">Tiempo estimado de levado:</span>
                      <span className="font-bold text-[#D4A373] flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> 48 horas
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#E6CCB2]/50 mt-6 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-stone-600">Precio Estimado:</span>
                    <span className="text-3xl font-black text-[#D4A373]">
                      ${(8.00 + (extras.length * 0.90)).toFixed(2)}
                    </span>
                  </div>
                  <button
                    onClick={agregarPanPersonalizado}
                    className="w-full py-4 bg-[#D4A373] hover:bg-[#c39262] text-white font-extrabold text-sm uppercase tracking-wider rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    Agregar al Pedido <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </div>
          </section>
        )}

        {/* VISTA 4: CLUB DE PANES (SUSCRIPCIONES) */}
        {vista === 'club' && (
          <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#D4A373]/20 text-[#D4A373] border border-[#D4A373]/30 uppercase tracking-widest mb-3">
                Suscripciones Gourmet
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Únete al Masa Madre Club</h2>
              <p className="text-stone-600 mt-2 text-base">
                Pan fresco directamente de nuestros hornos a tu mesa todos los fines de semana. Sin preocupaciones de stock.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Plan Básico */}
              <div className="bg-white rounded-3xl p-8 border border-[#E6CCB2] flex flex-col justify-between shadow-sm relative overflow-hidden">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-black text-[#4A3B32]">Panista Casual</h3>
                    <p className="text-stone-500 text-xs mt-1">Ideal para solteros y parejas</p>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-[#D4A373]">$24.00</span>
                    <span className="text-stone-400 text-xs font-semibold">/ mes</span>
                  </div>
                  <p className="text-stone-600 text-xs leading-relaxed">
                    La dosis perfecta de pan premium para tus desayunos de fin de semana.
                  </p>
                  <ul className="space-y-3 pt-4 border-t border-stone-50 text-xs text-stone-600">
                    <li className="flex items-center gap-2">
                      <span className="p-0.5 bg-[#FAF6F0] rounded text-[#D4A373]"><Check className="w-3.5 h-3.5" /></span>
                      <span>2 hogazas de masa madre clásicas al mes</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="p-0.5 bg-[#FAF6F0] rounded text-[#D4A373]"><Check className="w-3.5 h-3.5" /></span>
                      <span>1 docena de croissants artesanos</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="p-0.5 bg-[#FAF6F0] rounded text-[#D4A373]"><Check className="w-3.5 h-3.5" /></span>
                      <span>Entregas quincenales (Sábado mañana)</span>
                    </li>
                  </ul>
                </div>
                <button 
                  onClick={() => {
                    agregarAlCarrito({ id: 101, nombre: 'Suscripción Panista Casual', precio: 24.00, imagen: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=200', descripcion: 'Suscripción mensual casual.', tiempoPreparacion: 'Mensual' });
                    setVista('carrito');
                  }}
                  className="w-full mt-8 py-3 bg-white hover:bg-[#FAF6F0] border-2 border-[#E6CCB2] text-[#4A3B32] font-bold text-xs uppercase tracking-wider rounded-xl transition-all"
                >
                  Suscribirme Ahora
                </button>
              </div>

              {/* Plan Popular */}
              <div className="bg-white rounded-3xl p-8 border-2 border-[#D4A373] flex flex-col justify-between shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-[#D4A373] text-white text-[10px] font-black px-4 py-1.5 rounded-bl-xl uppercase tracking-wider">
                  Más Popular
                </div>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-black text-[#4A3B32]">Panista Gourmet</h3>
                    <p className="text-stone-500 text-xs mt-1">El favorito de las familias amantes de la gastronomía</p>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-[#D4A373]">$42.00</span>
                    <span className="text-stone-400 text-xs font-semibold">/ mes</span>
                  </div>
                  <p className="text-stone-600 text-xs leading-relaxed">
                    Suficiente pan artesano para toda la semana, con variedades exclusivas que cambian mensualmente.
                  </p>
                  <ul className="space-y-3 pt-4 border-t border-stone-50 text-xs text-stone-600">
                    <li className="flex items-center gap-2">
                      <span className="p-0.5 bg-[#FAF6F0] rounded text-[#D4A373]"><Check className="w-3.5 h-3.5" /></span>
                      <span>4 hogazas gourmet al mes (con semillas, centeno, espelta)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="p-0.5 bg-[#FAF6F0] rounded text-[#D4A373]"><Check className="w-3.5 h-3.5" /></span>
                      <span>2 docenas de croissants/babkas de autor</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="p-0.5 bg-[#FAF6F0] rounded text-[#D4A373]"><Check className="w-3.5 h-3.5" /></span>
                      <span>Entregas semanales garantizadas</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="p-0.5 bg-[#FAF6F0] rounded text-[#D4A373]"><Check className="w-3.5 h-3.5" /></span>
                      <span>Acceso preferente al Taller de Panes con 20% descuento</span>
                    </li>
                  </ul>
                </div>
                <button 
                  onClick={() => {
                    agregarAlCarrito({ id: 102, nombre: 'Suscripción Panista Gourmet', precio: 42.00, imagen: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=200', descripcion: 'Suscripción mensual Gourmet.', tiempoPreparacion: 'Mensual' });
                    setVista('carrito');
                  }}
                  className="w-full mt-8 py-3 bg-[#D4A373] hover:bg-[#c39262] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md"
                >
                  Suscribirme Ahora
                </button>
              </div>

              {/* Plan Maestro */}
              <div className="bg-white rounded-3xl p-8 border border-[#E6CCB2] flex flex-col justify-between shadow-sm relative overflow-hidden">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-black text-[#4A3B32]">Pan de Oro</h3>
                    <p className="text-stone-500 text-xs mt-1">Suscripción Premium Total</p>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-[#D4A373]">$69.00</span>
                    <span className="text-stone-400 text-xs font-semibold">/ mes</span>
                  </div>
                  <p className="text-stone-600 text-xs leading-relaxed">
                    Para los verdaderos puristas del pan y repostería europea. Regalos mensuales incluidos.
                  </p>
                  <ul className="space-y-3 pt-4 border-t border-stone-50 text-xs text-stone-600">
                    <li className="flex items-center gap-2">
                      <span className="p-0.5 bg-[#FAF6F0] rounded text-[#D4A373]"><Check className="w-3.5 h-3.5" /></span>
                      <span>Pan ilimitado los fines de semana (hogazas de libre elección)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="p-0.5 bg-[#FAF6F0] rounded text-[#D4A373]"><Check className="w-3.5 h-3.5" /></span>
                      <span>Toda la repostería dulce que elijas</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="p-0.5 bg-[#FAF6F0] rounded text-[#D4A373]"><Check className="w-3.5 h-3.5" /></span>
                      <span>1 frasco de mantequilla artesana trufada cada mes</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="p-0.5 bg-[#FAF6F0] rounded text-[#D4A373]"><Check className="w-3.5 h-3.5" /></span>
                      <span>Clase masterclass online anual sobre Masa Madre</span>
                    </li>
                  </ul>
                </div>
                <button 
                  onClick={() => {
                    agregarAlCarrito({ id: 103, nombre: 'Suscripción Pan de Oro', precio: 69.00, imagen: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=200', descripcion: 'Suscripción de lujo.', tiempoPreparacion: 'Mensual' });
                    setVista('carrito');
                  }}
                  className="w-full mt-8 py-3 bg-white hover:bg-[#FAF6F0] border-2 border-[#E6CCB2] text-[#4A3B32] font-bold text-xs uppercase tracking-wider rounded-xl transition-all"
                >
                  Suscribirme Ahora
                </button>
              </div>

            </div>
          </section>
        )}

        {/* VISTA 5: CARRITO DE COMPRAS */}
        {vista === 'carrito' && (
          <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
            <h2 className="text-3xl font-extrabold text-[#2C1B18] tracking-tight mb-8">Tu Carrito de Compra</h2>
            
            {carrito.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-[#E6CCB2] shadow-sm space-y-6">
                <div className="w-16 h-16 bg-[#FAF6F0] rounded-full flex items-center justify-center mx-auto text-stone-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Tu carrito está esperando pan caliente</h3>
                  <p className="text-stone-500 text-sm mt-1">Explora nuestro catálogo para agregar las mejores hogazas rústicas de la ciudad.</p>
                </div>
                <button 
                  onClick={() => setVista('catalogo')}
                  className="px-6 py-3 bg-[#4A3B32] hover:bg-[#D4A373] text-white font-bold rounded-xl transition-colors text-xs uppercase tracking-wider"
                >
                  Ir al Catálogo
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Lista de Items */}
                <div className="lg:col-span-8 space-y-4">
                  {carrito.map((item) => (
                    <div key={item.id} className="bg-white p-4 rounded-2xl border border-[#E6CCB2] flex gap-4 items-center justify-between">
                      <img 
                        src={item.imagen} 
                        alt={item.nombre} 
                        className="w-16 h-16 object-cover rounded-lg border border-stone-100"
                      />
                      <div className="flex-grow">
                        <h4 className="font-extrabold text-sm">{item.nombre}</h4>
                        <p className="text-stone-500 text-[10px] line-clamp-1">{item.descripcion}</p>
                        <span className="text-xs font-bold text-[#D4A373]">${item.precio.toFixed(2)} c/u</span>
                      </div>
                      
                      {/* Controles de Cantidad */}
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => actualizarCantidad(item.id, -1)}
                          className="w-8 h-8 bg-stone-100 hover:bg-stone-200 text-stone-600 rounded-full flex items-center justify-center text-sm font-bold"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-sm font-extrabold">{item.cantidad}</span>
                        <button 
                          onClick={() => actualizarCantidad(item.id, 1)}
                          className="w-8 h-8 bg-stone-100 hover:bg-stone-200 text-stone-600 rounded-full flex items-center justify-center text-sm font-bold"
                        >
                          +
                        </button>
                        
                        <button 
                          onClick={() => eliminarDelCarrito(item.id)}
                          className="p-2 text-stone-400 hover:text-red-500 transition-colors ml-2"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Resumen de Pedido */}
                <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-[#E6CCB2] h-fit space-y-6">
                  <h3 className="font-extrabold text-lg border-b border-stone-100 pb-3">Resumen de Compra</h3>
                  
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-stone-500">Subtotal:</span>
                      <span className="font-bold">${totalCarrito.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-500">Envío Express (24h):</span>
                      <span className="font-bold text-green-600">Gratis</span>
                    </div>
                    <div className="flex justify-between border-t border-stone-100 pt-3 text-sm">
                      <span className="font-extrabold">Total:</span>
                      <span className="font-extrabold text-[#D4A373]">${totalCarrito.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="pt-4 space-y-3">
                    <button 
                      onClick={vaciarCarrito}
                      className="w-full py-3.5 bg-[#D4A373] hover:bg-[#c39262] text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all"
                    >
                      Confirmar Pedido (Simular)
                    </button>
                    <button 
                      onClick={() => setVista('catalogo')}
                      className="w-full py-3 bg-transparent hover:bg-stone-50 text-stone-500 text-xs font-semibold rounded-xl transition-all"
                    >
                      Continuar Comprando
                    </button>
                  </div>
                </div>

              </div>
            )}
          </section>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-[#4A3B32] text-white border-t border-[#D4A373]/30 pt-16 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Logo e info de marca */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="p-2 bg-white/10 text-[#FAF6F0] rounded-full">
                <Flame className="w-5 h-5 text-[#D4A373]" />
              </span>
              <div>
                <h4 className="font-black text-md uppercase tracking-wider">Masa Madre</h4>
                <p className="text-[9px] tracking-widest text-[#D4A373] uppercase">Boutique Digital</p>
              </div>
            </div>
            <p className="text-xs text-stone-300 leading-relaxed">
              Artesanía rústica combinada con tecnología interactiva para llevarte a casa panes de calidad excepcional de forma programada y personalizada.
            </p>
          </div>

          {/* Enlaces de Interés */}
          <div>
            <h5 className="font-bold text-sm text-[#D4A373] mb-4 uppercase tracking-wider">Explorar</h5>
            <ul className="space-y-2 text-xs text-stone-300">
              <li><button onClick={() => setVista('catalogo')} className="hover:text-white transition-colors">Panes de Masa Madre</button></li>
              <li><button onClick={() => setVista('taller')} className="hover:text-white transition-colors">Taller de Panes de Autor</button></li>
              <li><button onClick={() => setVista('club')} className="hover:text-white transition-colors">Suscripciones Mensuales</button></li>
              <li><a href="#" className="hover:text-white transition-colors">Nuestra Filosofía Orgánica</a></li>
            </ul>
          </div>

          {/* Información Técnica del Taller */}
          <div>
            <h5 className="font-bold text-sm text-[#D4A373] mb-4 uppercase tracking-wider">Nuestro Taller</h5>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>Materia Prima: Harinas de Piedra Ecológicas</li>
              <li>Proceso de Levado: 36 Horas Lentas</li>
              <li>Envío de Panes: Martes, Jueves y Sábados</li>
              <li>Garantía de Frescura: Recién horneados por la mañana</li>
            </ul>
          </div>

          {/* Boletín de Novedades */}
          <div className="space-y-4">
            <h5 className="font-bold text-sm text-[#D4A373] mb-4 uppercase tracking-wider">Recibe Recetas & Descuentos</h5>
            <p className="text-xs text-stone-300">Apúntate para recibir secretos de panadería casera y promociones en lotes limitados.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Tu email gourmet" 
                className="px-3.5 py-2 rounded-lg bg-stone-800 text-xs w-full text-white placeholder-stone-500 focus:outline-none focus:ring-1 focus:ring-[#D4A373]"
              />
              <button 
                onClick={() => mostrarNotificacion('¡Suscrito al boletín de Masa Madre!')}
                className="px-4 py-2 bg-[#D4A373] hover:bg-[#c39262] rounded-lg text-xs font-bold transition-colors"
              >
                Unirse
              </button>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-[#D4A373]/20 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-stone-400 gap-4">
          <p>© 2026 Masa Madre. Diseñado con amor y levadura natural para revolucionar el sector gourmet.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Términos de Servicio</a>
            <a href="#" className="hover:text-white transition-colors">Política de Envíos Express</a>
            <a href="#" className="hover:text-white transition-colors">Soporte Panista</a>
          </div>
        </div>
      </footer>

    </div>
  );
}