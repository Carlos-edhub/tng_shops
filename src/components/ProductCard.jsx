import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useWhatsApp } from '../hooks/useWhatsApp';
import { useCartDispatch, CART_ACTIONS } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import IntensityBar from './IntensityBar';

export default function ProductCard({ product, index = 0, compact = false }) {
  const [isHovered, setIsHovered] = useState(false);
  const { orderProduct } = useWhatsApp();
  const dispatch = useCartDispatch();
  const { addToast } = useToast();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch({
      type: CART_ACTIONS.ADD,
      product: {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      },
    });
    addToast(`${product.name} añadido al carrito`, 'success');
  };

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  const savings = product.originalPrice
    ? (product.originalPrice - product.price).toFixed(2)
    : 0;

  return (
    <motion.article
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link to={`/producto/${product.id}`} className="product-card-link">
        {/* Image */}
        <div className="product-card-image">
          <img
            src={product.image}
            alt={`${product.name} perfume ${product.brand}`}
            loading="lazy"
          />
        </div>

        {/* Info */}
        <div className="product-card-body">
          <span className="product-card-brand">{product.brand}</span>
          <h3 className="product-card-name">{product.name}</h3>

          {product.family && (
            <span className="product-card-family">{product.family}</span>
          )}

          {!compact && (
            <div className="product-card-bars">
              <IntensityBar value={product.intensity || 3} label="Int." />
              <IntensityBar value={product.longevity || 3} label="Dur." />
            </div>
          )}

          <div className="product-card-meta">
            <span className="product-card-notes">{product.notes}</span>
            <span className="product-card-volume">{product.volume}</span>
          </div>

          {/* Price */}
          <div className="product-card-price">
            <div className="product-card-price-main">
              <span className="product-card-price-current">
                {product.price.toFixed(2)}€
              </span>
              {product.originalPrice && (
                <span className="product-card-price-old">
                  {product.originalPrice.toFixed(2)}€
                </span>
              )}
            </div>
            {discount > 0 && (
              <span className="product-card-savings">
                Ahorras {savings}€
              </span>
            )}
          </div>

          {/* Free shipping */}
          {product.price >= 30 && (
            <span className="product-card-shipping">Envío gratis</span>
          )}
        </div>
      </Link>

      {/* Actions */}
      {!compact && (
        <div className="product-card-actions">
          <button
            className="product-card-btn product-card-btn--cart"
            onClick={handleAddToCart}
            aria-label={`Añadir ${product.name} al carrito`}
          >
            Añadir al carrito
          </button>
          <button
            className="product-card-btn product-card-btn--whatsapp"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              orderProduct(product.name);
            }}
            aria-label={`Comprar ${product.name} por WhatsApp`}
          >
            WhatsApp
          </button>
        </div>
      )}
    </motion.article>
  );
}
