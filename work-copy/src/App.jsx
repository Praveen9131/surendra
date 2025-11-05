import { useState, useEffect } from 'react';
import { CartProvider, useCart } from './context/CartContext';
import { ProductsProvider } from './context/ProductsContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Categories from './components/Categories';
import Deals from './components/Deals';
import FeaturedProducts from './components/FeaturedProducts';
import About from './components/About';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Cart from './components/Cart';
import Toast from './components/Toast';

function AppContent() {
  const { getCartCount, toastMessage, showToast, setShowToast } = useCart();
  const handleToggleWishlist = (productId) => {
    console.log(`Toggled wishlist for product ${productId}`);
  };

  // Smooth scroll for anchor links
  useEffect(() => {
    const handleClick = (e) => {
      let target = e.target;
      // Check if clicked element or its parent is a link
      while (target && target !== document.body) {
        if (target.tagName === 'A') {
          const href = target.getAttribute('href');
          if (href && href.startsWith('#')) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
              const offset = 80; // Account for fixed navbar
              const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - offset;
              window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
              });
            }
            return;
          }
        }
        target = target.parentElement;
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('[data-animate]');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="App relative">
      <Navbar cartCount={getCartCount()} />
      <main>
        <Hero />
        <Features />
        <Deals />
        <Categories />
        <FeaturedProducts
          onToggleWishlist={handleToggleWishlist}
        />
        <About />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
      <ScrollToTop />
      <Cart />
      <Toast
        message={toastMessage}
        show={showToast}
        onClose={() => setShowToast(false)}
      />
    </div>
  );
}

function App() {
  return (
    <ProductsProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </ProductsProvider>
  );
}

export default App;

