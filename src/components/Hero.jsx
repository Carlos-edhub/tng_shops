/**
 * Hero.jsx - Hero principal con animaciones avanzadas
 *
 * Incluye: gradiente animado, partículas flotantes,
 * texto con aparición escalonada, imagen con anillos expansivos
 * e indicador de scroll.
 */

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.6 } },
};

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const rafRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleMouseMove = (e) => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        const rect = document.getElementById('hero-media')?.getBoundingClientRect();
        if (!rect) { rafRef.current = null; return; }
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * -12;
        setMousePos({ x, y });
        rafRef.current = null;
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const titleWords = ['Perfumes', 'que', 'enamoran'];

  return (
    <section className="hero" role="banner">
      {/* Imagen de fondo absoluta */}
      <div className="hero-bg" aria-hidden="true">
        <img src="/images/imagenHeroPx.png" alt="" />
      </div>

      {/* Partículas flotantes */}
      <div className="hero-particles" aria-hidden="true">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="hero-particle"
            style={{
              left: `${15 + i * 14}%`,
              top: `${20 + (i % 3) * 25}%`,
              width: `${4 + (i % 3) * 4}px`,
              height: `${4 + (i % 3) * 4}px`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${3 + (i % 3)}s`,
            }}
          />
        ))}
      </div>

      <div className="container hero-inner hero-inner--full">
        {/* Columna de texto */}
        <motion.div
          className="hero-copy"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero-badge" variants={fadeUp}>
            <span className="hero-badge-dot" />
            Nuevas fragancias 2026
          </motion.div>

          <motion.h1 variants={containerVariants}>
            {titleWords.map((word, i) => (
              <motion.span
                key={i}
                variants={wordVariants}
                style={{ display: 'inline-block', marginRight: '0.35em' }}
              >
                {i === 2 ? <span className="hero-highlight">{word}</span> : word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p variants={fadeUp}>
            Fragancias originales Lattafa, Armaf y más, con envío rápido y asesoría personal por WhatsApp.
          </motion.p>

          <motion.div className="hero-cta" variants={fadeUp}>
            <Link to="/tienda" className="btn btn-primary btn-hero" aria-label="Explorar nuestra tienda de perfumes">
              Explorar tienda
            </Link>
            <Link to="/nosotros" className="btn btn-outline btn-hero" aria-label="Conocer más sobre tng_shops">
              Conócenos
            </Link>
          </motion.div>
          
          <motion.div className="hero-social" variants={fadeUp}>
            <div className="hero-avatars">
              <div className="hero-avatar" style={{backgroundImage: 'url(https://i.pravatar.cc/32?img=1)'}} />
              <div className="hero-avatar" style={{backgroundImage: 'url(https://i.pravatar.cc/32?img=5)'}} />
              <div className="hero-avatar" style={{backgroundImage: 'url(https://i.pravatar.cc/32?img=8)'}} />
              <div className="hero-avatar" style={{backgroundImage: 'url(https://i.pravatar.cc/32?img=11)'}} />
              <div className="hero-avatar hero-avatar--more">+</div>
            </div>
            <div className="hero-stars">
              <span className="hero-stars-icons">★★★★★</span>
              <span className="hero-stars-text">4.8/5 · 200+ reseñas</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Espacio para mantener el layout */}
        <div className="hero-media" aria-hidden="true" />
      </div>

      {/* Indicador de scroll */}
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        aria-hidden="true"
      >
        <span className="scroll-text">Scroll</span>
        <div className="scroll-line">
          <motion.div
            className="scroll-dot"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  );
}