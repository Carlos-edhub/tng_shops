import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';
import SEO from '../components/SEO';
import IntensityBar from '../components/IntensityBar';
import products from '../data/products';
import { useCartDispatch, CART_ACTIONS } from '../context/CartContext';
import { useWhatsApp } from '../hooks/useWhatsApp';
import { useToast } from '../context/ToastContext';

const REVIEWS = {
  2: [
    { name: 'Ana B.', rating: 5, date: 'Abr 2026', text: 'Femenino y dulce, me encanta.' },
    { name: 'Sofía R.', rating: 4, date: 'Feb 2026', text: 'Muy rico, dura bastante.' },
  ],
  4: [
    { name: 'Laura T.', rating: 5, date: 'Abr 2026', text: 'Dulce y tropical, perfecto para verano.' },
    { name: 'María F.', rating: 4, date: 'Mar 2026', text: 'El coco y la vainilla son adictivos.' },
  ],
  6: [
    { name: 'Elena G.', rating: 5, date: 'Abr 2026', text: 'Más intensa que la Yara clásica, me encanta.' },
    { name: 'Carmen P.', rating: 5, date: 'Mar 2026', text: 'Ambarada y elegante, ideal para noche.' },
  ],
};

/* ===== Iconos (SVG) adaptados a TNG ===== */
const StarIcon = ({ filled, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor" strokeWidth={filled ? '0' : '1.5'} className={className} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
  </svg>
);

const HeartIcon = ({ filled = false, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor" strokeWidth={filled ? '0' : '1.5'} className={className} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
  </svg>
);

const ShoppingBagIcon = ({ className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path fillRule="evenodd" d="M7.5 6v.75H5.513c-.96 0-1.764.724-1.865 1.679l-1.263 12A1.875 1.875 0 004.25 22.5h15.5a1.875 1.875 0 001.865-2.071l-1.263-12a1.875 1.875 0 00-1.865-1.679H16.5V6a4.5 4.5 0 10-9 0zM12 3a3 3 0 00-3 3v.75h6V6a3 3 0 00-3-3zm-3 8.25a3 3 0 106 0v-.75a.75.75 0 011.5 0v.75a4.5 4.5 0 11-9 0v-.75a.75.75 0 011.5 0v.75z" clipRule="evenodd" />
  </svg>
);

const ArrowRightIcon = ({ className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path fillRule="evenodd" d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z" clipRule="evenodd" />
  </svg>
);

const ArrowLeftIcon = ({ className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path fillRule="evenodd" d="M11.03 3.97a.75.75 0 010 1.06l-6.22 6.22H21a.75.75 0 010 1.5H4.81l6.22 6.22a.75.75 0 11-1.06 1.06l-7.5-7.5a.75.75 0 010-1.06l7.5-7.5a.75.75 0 011.06 0z" clipRule="evenodd" />
  </svg>
);

const CheckIcon = ({ className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 01.208 1.04l-9 13.5a.75.75 0 01-1.154.114l-6-6a.75.75 0 011.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 011.04-.208z" clipRule="evenodd" />
  </svg>
);

const TruckIcon = ({ className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
  </svg>
);

const ShieldCheckIcon = ({ className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
  </svg>
);

/* ===== Helper: estrellas ===== */
function StarRating({ rating, size = 'md' }) {
  const sizeMap = { sm: '0.85rem', md: '1.1rem', lg: '1.4rem' };
  const filled = [1, 2, 3, 4, 5].map((i) => i <= Math.round(Number(rating)));
  return (
    <span className="detail-rating-stars" style={{ fontSize: sizeMap[size] || sizeMap.md }}>
      {filled.map((f, i) => (
        <StarIcon key={i} filled={f} className="detail-star-icon" />
      ))}
    </span>
  );
}

/* ===== Helper: piramide de notas ===== */
function NotesPyramid({ notes }) {
  const parts = notes.split(',').map((s) => s.trim());
  if (parts.length < 2) return null;

  // Reparto equilibrado de las notas en 3 capas (Salida / Corazón / Fondo)
  const splitIntoLayers = (arr) => {
    const n = arr.length;
    if (n < 3) return { salida: [arr[0]], corazon: [], fondo: [arr[1]] };
    const base = Math.floor(n / 3);
    const rem = n % 3;
    const salidaCount = base + (rem > 0 ? 1 : 0);
    const fondoCount = base;
    const corazonCount = n - salidaCount - fondoCount;
    return {
      salida: arr.slice(0, salidaCount),
      corazon: arr.slice(salidaCount, salidaCount + corazonCount),
      fondo: arr.slice(-fondoCount),
    };
  };

  const { salida, corazon, fondo } = splitIntoLayers(parts);

  const layers = [{ label: 'Salida', notes: salida.join(', '), size: '35%' }];
  if (corazon.length > 0) {
    layers.push({ label: 'Corazón', notes: corazon.join(', '), size: '35%' });
  }
  layers.push({ label: 'Fondo', notes: fondo.join(', '), size: '35%' });

  return (
    <div className="pyramid">
      {layers.map((layer, i) => (
        <div key={i} className="pyramid-layer" style={{ width: layer.size }}>
          <span className="pyramid-label">{layer.label}</span>
          <span className="pyramid-notes">{layer.notes}</span>
        </div>
      ))}
    </div>
  );
}
/* ===== Página de detalle de producto ===== */
export default function ProductDetailPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const dispatch = useCartDispatch();
  const { orderProduct } = useWhatsApp();
  const { addToast } = useToast();

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState('descripcion');

  if (!product) {
    return (
      <>
        <SEO title="Producto no encontrado" />
        <main id="main-content">
          <section className="shop" style={{ textAlign: 'center', padding: '6rem 0' }}>
            <div className="container">
              <h2 style={{ fontSize: '2rem', marginBottom: '1rem', fontWeight: 700 }}>Producto no encontrado</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>El perfume que buscas no está disponible.</p>
              <Link to="/tienda" className="btn btn-primary">Ver todos los productos</Link>
            </div>
          </section>
        </main>
      </>
    );
  }

  const handleAddToCart = () => {
    dispatch({ type: CART_ACTIONS.ADD, product: { id: product.id, name: product.name, price: product.price, image: product.image } });
    addToast(`${product.name} añadido al carrito`, 'success');
  };

  const productReviews = REVIEWS[product.id] || [
    { name: 'Cliente verificado', rating: 5, date: '2026', text: 'Aroma excelente, envío rápido.' },
    { name: 'Cliente verificado', rating: 4, date: '2026', text: 'Buena relación calidad-precio.' },
  ];

  const avgRating = (productReviews.reduce((s, r) => s + r.rating, 0) / productReviews.length).toFixed(1);

  const related = products
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  const productTitle = `${product.name} — ${product.brand}`;
  const productDesc = `${product.description} Precio: ${product.price.toFixed(2)}€. ${product.volume}.`;

  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];

  const nextImage = () => setSelectedImage((prev) => prev === gallery.length - 1 ? 0 : prev + 1);
  const prevImage = () => setSelectedImage((prev) => prev === 0 ? gallery.length - 1 : prev - 1);
  const decreaseQuantity = () => { if (quantity > 1) setQuantity(quantity - 1); };
  const increaseQuantity = () => setQuantity(quantity + 1);

  const categoryColors = {
    Hombre: { bg: 'rgba(59,130,246,0.12)', text: '#60a5fa', border: 'rgba(59,130,246,0.2)' },
    Mujer: { bg: 'rgba(236,72,153,0.12)', text: '#f472b6', border: 'rgba(236,72,153,0.2)' },
  };
  const cc = categoryColors[product.category] || categoryColors.Mujer;

  const highlights = product.notes.split(',').length >= 2
    ? [
        'Fragancia original Lattafa de alta calidad',
        `Familia olfativa: ${product.family}`,
        `Intensidad ${product.intensity}/5 · Duración ${product.longevity}/5`,
        `Presentación: ${product.volume} · Envío rápido`,
      ]
    : [];

  return (
    <>
      <SEO title={productTitle} description={productDesc} image={product.image} type="product" />
      <main id="main-content">
        <section className="shop" style={{ padding: '1.5rem 0 3rem' }}>
          <div className="container">

            {/* Breadcrumb */}
            <nav className="detail-breadcrumb" aria-label="Migas de pan">
              <ol>
                <li><Link to="/">Inicio</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link to="/tienda">Tienda</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link to={`/categoria/${product.category?.toLowerCase()}`}>{product.category}</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{product.name}</li>
              </ol>
            </nav>

            <div className="detail-grid">

              {/* GALERÍA DE IMÁGENES */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="detail-gallery"
              >
                <div className="detail-image-main">
                  <button
                    className="detail-nav-btn detail-nav-btn--left"
                    onClick={prevImage}
                    aria-label="Imagen anterior"
                  >
                    <ArrowLeftIcon />
                  </button>

                  <motion.img
                    key={selectedImage}
                    src={gallery[selectedImage]}
                    alt={product.name}
                    loading="lazy"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  />

                  <button
                    className="detail-nav-btn detail-nav-btn--right"
                    onClick={nextImage}
                    aria-label="Imagen siguiente"
                  >
                    <ArrowRightIcon />
                  </button>
                </div>

                {gallery.length > 1 && (
                  <div className="detail-thumbnails">
                    {gallery.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedImage(i)}
                        className={`detail-thumb ${selectedImage === i ? 'detail-thumb--active' : ''}`}
                        aria-label={`Ver imagen ${i + 1}`}
                      >
                        <img src={img} alt="" />
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>

              {/* INFO DEL PRODUCTO */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="detail-info"
              >
                <div className="detail-info-head">
                  <div>
                    <div className="detail-meta-line">
                      <span className="detail-category-badge" style={{ background: cc.bg, color: cc.text, border: `1px solid ${cc.border}` }}>
                        {product.category}
                      </span>
                      <span className="detail-brand-text">{product.brand} · {product.volume}</span>
                    </div>
                    <h1 className="detail-title">{product.name}</h1>
                    <div className="detail-rating-line">
                      <StarRating rating={avgRating} size="sm" />
                      <span className="detail-rating-text">{avgRating} ({productReviews.length} opiniones)</span>
                    </div>
                  </div>
                  <button
                    className={`detail-wishlist ${isWishlisted ? 'detail-wishlist--active' : ''}`}
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    aria-label={isWishlisted ? 'Quitar de favoritos' : 'Añadir a favoritos'}
                  >
                    <HeartIcon filled={isWishlisted} />
                  </button>
                </div>

                <div className="detail-price-line">
                  <span className="detail-price-current">{product.price.toFixed(2)}€</span>
                  {product.originalPrice && (
                    <span className="detail-price-old">{product.originalPrice.toFixed(2)}€</span>
                  )}
                  {discount > 0 && (
                    <span className="detail-save-badge">-{discount}%</span>
                  )}
                  <span className="detail-stock">En stock</span>
                </div>

                {/* Pestañas */}
                <div className="detail-tabs">
                  {['descripcion', 'detalles', 'envio'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`detail-tab ${activeTab === tab ? 'detail-tab--active' : ''}`}
                    >
                      {tab === 'descripcion' ? 'Descripción' : tab === 'detalles' ? 'Detalles' : 'Envío'}
                    </button>
                  ))}
                </div>

                <div className="detail-tab-panel">
                  {activeTab === 'descripcion' && (
                    <div>
                      <p className="detail-desc">{product.description}</p>
                      {highlights.length > 0 && (
                        <ul className="detail-highlights">
                          {highlights.map((h, i) => (
                            <li key={i} className="detail-highlight">
                              <CheckIcon />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      <NotesPyramid notes={product.notes} />
                      <div className="detail-intensity-card">
                        <IntensityBar value={product.intensity || 3} label="Intensidad" variant="detail" />
                        <IntensityBar value={product.longevity || 3} label="Duración" variant="detail" />
                      </div>
                    </div>
                  )}

                  {activeTab === 'detalles' && (
                    <div className="detail-specs">
                      <div className="detail-spec">
                        <span className="detail-spec-label">Marca</span>
                        <span className="detail-info-value">{product.brand}</span>
                      </div>
                      <div className="detail-spec">
                        <span className="detail-spec-label">Familia</span>
                        <span className="detail-info-value">{product.family}</span>
                      </div>
                      <div className="detail-spec">
                        <span className="detail-spec-label">Volumen</span>
                        <span className="detail-info-value">{product.volume}</span>
                      </div>
                      <div className="detail-spec">
                        <span className="detail-spec-label">Categoría</span>
                        <span className="detail-info-value">{product.category}</span>
                      </div>
                      <div className="detail-spec">
                        <span className="detail-spec-label">Notas</span>
                        <span className="detail-info-value detail-spec-long">{product.notes}</span>
                      </div>
                    </div>
                  )}

                  {activeTab === 'envio' && (
                    <div className="detail-shipping">
                      <div className="detail-shipping-item">
                        <TruckIcon />
                        <div>
                          <h3>Envío gratis</h3>
                          <p>{product.price >= 30 ? 'En pedidos de 30€ o más' : 'Consulta tarifas al finalizar'}</p>
                        </div>
                      </div>
                      <div className="detail-shipping-item">
                        <ShieldCheckIcon />
                        <div>
                          <h3>Devoluciones 30 días</h3>
                          <p>Devolución sin complicaciones</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Selector de volumen */}
                <div className="detail-options">
                  <h3>Volumen</h3>
                  <button className="detail-option detail-option--active">{product.volume}</button>
                </div>

                {/* Cantidad + Añadir al carrito */}
                <div className="detail-buy">
                  <div className="detail-quantity">
                    <button onClick={decreaseQuantity} disabled={quantity <= 1} aria-label="Disminuir cantidad">−</button>
                    <span>{quantity}</span>
                    <button onClick={increaseQuantity} aria-label="Aumentar cantidad">+</button>
                  </div>
                  <button className="detail-btn-add" onClick={handleAddToCart}>
                    <ShoppingBagIcon />
                    Añadir al carrito
                  </button>
                </div>
                <button className="detail-btn-whatsapp" onClick={() => orderProduct(product.name)}>
                  Comprar por WhatsApp
                </button>
              </motion.div>
            </div>

            {/* VALORACIONES */}
            <motion.section
              className="reviews-section"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h2>Valoraciones</h2>
              <div className="reviews-summary">
                <span className="reviews-avg">{avgRating}</span>
                <div>
                  <StarRating rating={avgRating} size="lg" />
                  <span className="reviews-count">{productReviews.length} opiniones</span>
                </div>
              </div>
              <div className="reviews-list">
                {productReviews.map((review, i) => (
                  <div key={i} className="review-card">
                    <div className="review-head">
                      <span className="review-name">{review.name}</span>
                      <StarRating rating={review.rating} size="sm" />
                    </div>
                    <p className="review-text">{review.text}</p>
                    <span className="review-date">{review.date}</span>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* PRODUCTOS RELACIONADOS */}
            {related.length > 0 && (
              <motion.section
                className="related-section"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <h2>También te puede gustar</h2>
                <div className="related-grid">
                  {related.map((p) => (
                    <Link key={p.id} to={`/producto/${p.id}`} className="related-card">
                      <div className="related-card-media" style={{ background: '#fff' }}>
                        <img src={p.image} alt={p.name} loading="lazy" />
                      </div>
                      <div className="related-card-brand">{p.brand}</div>
                      <h3 className="related-card-name">{p.name}</h3>
                      <div className="related-card-price">
                        <span className="price">{p.price.toFixed(2)}€</span>
                        {p.originalPrice && <span className="price-old">{p.originalPrice.toFixed(2)}€</span>}
                      </div>
                    </Link>
                  ))}
                </div>
              </motion.section>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
