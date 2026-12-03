import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import { useCart, useCartDispatch, CART_ACTIONS } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useWhatsApp } from '../hooks/useWhatsApp';
import products from '../data/products';
import ProductCard from '../components/ProductCard';

export default function CartPage() {
  const { items, totalItems, totalPrice } = useCart();
  const dispatch = useCartDispatch();
  const { addToast } = useToast();
  const { orderProduct } = useWhatsApp();

  const handleCheckout = () => {
    if (items.length === 0) return;
    const productList = items
      .map((item) => `• ${item.name} x${item.quantity} = ${(item.price * item.quantity).toFixed(2)}€`)
      .join('\n');

    const message = `Hola, quiero hacer este pedido desde tng_shops:\n\n${productList}\n\nTotal: ${totalPrice.toFixed(2)}€`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/34663079312?text=${encoded}`, '_blank', 'width=600,height=600');
    addToast('Pedido enviado a WhatsApp', 'success');
  };

  const handleClearCart = () => {
    if (!window.confirm('¿Estás seguro de que quieres vaciar el carrito?')) return;
    dispatch({ type: CART_ACTIONS.CLEAR });
    addToast('Carrito vaciado', 'info');
  };

  if (items.length === 0) {
    return (
      <>
        <SEO title="Carrito" description="Tu carrito de compras en TNG Shops" />
        <main id="main-content">
          <section className="cart-empty">
            <div className="container">
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
                <h2>Tu carrito está vacío</h2>
                <p>Aún no has añadido ningún perfume. ¡Explora nuestra tienda!</p>
                <Link to="/tienda" className="btn btn-primary">Ir a la tienda</Link>
              </motion.div>
            </div>
          </section>
        </main>
      </>
    );
  }

  return (
    <>
      <SEO title="Carrito" description="Revisa tu carrito de compras en TNG Shops" />
      <main id="main-content">
      <section className="shop" aria-labelledby="cart-title">
        <div className="container">
          <div className="cart-header">
            <div>
              <h2 id="cart-title">Tu carrito</h2>
              <p>{totalItems} producto{totalItems !== 1 ? 's' : ''}</p>
            </div>
            <button className="btn btn-outline cart-clear-btn" onClick={handleClearCart}>Vaciar carrito</button>
          </div>

          <div className="cart-items">
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="cart-item"
              >
                <img src={item.image} alt={item.name} className="cart-item-img" />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>{item.price.toFixed(2)}€</p>
                </div>

                <div className="cart-item-qty">
                  <button
                    className="btn btn-outline"
                    onClick={() => dispatch({ type: CART_ACTIONS.UPDATE_QTY, id: item.id, quantity: item.quantity - 1 })}
                    disabled={item.quantity <= 1}
                    aria-label={`Reducir cantidad de ${item.name}`}
                  >−</button>

                  <span>{item.quantity}</span>

                  <button
                    className="btn btn-outline"
                    onClick={() => dispatch({ type: CART_ACTIONS.UPDATE_QTY, id: item.id, quantity: item.quantity + 1 })}
                    aria-label={`Aumentar cantidad de ${item.name}`}
                  >+</button>
                </div>

                <div className="cart-item-total">
                  <span>{(item.price * item.quantity).toFixed(2)}€</span>
                </div>

                <button
                  className="cart-item-remove"
                  onClick={() => {
                    dispatch({ type: CART_ACTIONS.REMOVE, id: item.id });
                    addToast(`${item.name} eliminado del carrito`, 'info');
                  }}
                  aria-label={`Eliminar ${item.name} del carrito`}
                >✕</button>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="cart-summary"
          >
            <div className="cart-summary-total">
              <span className="label">Total:</span>
              <span className="price">{totalPrice.toFixed(2)}€</span>
            </div>
            <p className="cart-summary-info">
              {totalItems} producto{totalItems !== 1 ? 's' : ''} · Envío consultar por WhatsApp
            </p>
            <div className="cart-summary-actions">
              <Link to="/tienda" className="btn btn-outline">Seguir comprando</Link>
              <button className="btn btn-whatsapp" onClick={handleCheckout}>Pedir por WhatsApp</button>
            </div>
          </motion.div>

          <div className="cart-cross">
            <h3 className="cart-cross-title">También te puede gustar</h3>
            <div className="cart-cross-grid">
              {products
                .filter((p) => !items.some((i) => i.id === p.id))
                .filter((p) => items.some((i) => i.category === p.category))
                .slice(0, 4)
                .map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
            </div>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
