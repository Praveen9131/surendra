import { createContext, useContext, useState } from 'react';

const ProductsContext = createContext();

export const useProducts = () => {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductsProvider');
  }
  return context;
};

export const ProductsProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const allProducts = [
    {
      id: 1,
      name: 'Premium Logo Pack - Complete Design System',
      price: 149.99,
      originalPrice: 199.99,
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
      description: 'Complete logo design system with 100+ variations',
      tag: 'SALE',
      category: 'Design',
    },
    {
      id: 2,
      name: 'Professional Business Card Templates',
      price: 49.99,
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=300&fit=crop',
      description: 'Professional business card templates',
      tag: 'Printing',
      category: 'Printing',
    },
    {
      id: 3,
      name: 'Complete Brand Identity Kit Package',
      price: 299.99,
      originalPrice: 399.99,
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
      description: 'Complete brand identity package',
      tag: 'SALE',
      category: 'Design',
    },
    {
      id: 4,
      name: 'High-Quality Banner Printing Service',
      price: 79.99,
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=300&fit=crop',
      description: 'High-quality banner designs and printing',
      tag: 'Printing',
      category: 'Printing',
    },
    {
      id: 5,
      name: 'Modern Web Development Template',
      price: 89.99,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=300&fit=crop',
      description: 'Fully responsive React website template',
      tag: null,
      category: 'Web Development',
    },
    {
      id: 6,
      name: 'Premium Stock Photo Collection',
      price: 39.99,
      originalPrice: 59.99,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=300&fit=crop',
      description: 'High-resolution stock photography bundle',
      tag: 'SALE',
      category: 'Photography',
    },
    {
      id: 7,
      name: 'Video Editing Presets Pack',
      price: 69.99,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop',
      description: 'Professional video editing presets',
      tag: null,
      category: 'Video',
    },
    {
      id: 8,
      name: 'E-commerce Website Theme',
      price: 129.99,
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop',
      description: 'Complete e-commerce solution template',
      tag: null,
      category: 'Web Development',
    },
    {
      id: 9,
      name: 'Social Media Graphics Pack',
      price: 59.99,
      originalPrice: 79.99,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop',
      description: '100+ social media post templates',
      tag: 'SALE',
      category: 'Design',
    },
    {
      id: 10,
      name: 'Flyer Design Templates Bundle',
      price: 44.99,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1589829546156-245b77c8bcf6?w=400&h=300&fit=crop',
      description: 'Professional flyer templates collection',
      tag: 'Printing',
      category: 'Printing',
    },
    {
      id: 11,
      name: 'Mobile App UI Kit',
      price: 179.99,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop',
      description: 'Complete mobile app interface design kit',
      tag: null,
      category: 'Web Development',
    },
    {
      id: 12,
      name: 'Product Photography Bundle',
      price: 89.99,
      originalPrice: 129.99,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=400&h=300&fit=crop',
      description: 'High-quality product photography collection',
      tag: 'SALE',
      category: 'Photography',
    },
    {
      id: 13,
      name: 'Motion Graphics Templates',
      price: 99.99,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop',
      description: 'Premium motion graphics and animations',
      tag: null,
      category: 'Video',
    },
    {
      id: 14,
      name: 'Resume Template Pack',
      price: 34.99,
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=300&fit=crop',
      description: 'Professional resume and CV templates',
      tag: 'Printing',
      category: 'Printing',
    },
    {
      id: 15,
      name: 'WordPress Theme Bundle',
      price: 199.99,
      originalPrice: 299.99,
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop',
      description: 'Premium WordPress themes collection',
      tag: 'SALE',
      category: 'Web Development',
    },
    {
      id: 16,
      name: 'Portrait Photography Pack',
      price: 74.99,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
      description: 'Professional portrait photography collection',
      tag: null,
      category: 'Photography',
    },
    {
      id: 17,
      name: 'YouTube Thumbnail Templates',
      price: 49.99,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop',
      description: 'Eye-catching YouTube thumbnail designs',
      tag: null,
      category: 'Design',
    },
    {
      id: 18,
      name: 'Voiceover Audio Pack',
      price: 124.99,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=300&fit=crop',
      description: 'Professional voiceover audio files',
      tag: null,
      category: 'Audio',
    },
    {
      id: 19,
      name: 'Infographic Design Templates',
      price: 64.99,
      originalPrice: 89.99,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
      description: 'Creative infographic design templates',
      tag: 'SALE',
      category: 'Design',
    },
    {
      id: 20,
      name: 'Email Newsletter Templates',
      price: 54.99,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop',
      description: 'Professional email newsletter designs',
      tag: null,
      category: 'Marketing',
    },
  ];

  const searchProducts = (query) => {
    if (!query.trim()) return allProducts;
    
    const lowerQuery = query.toLowerCase();
    return allProducts.filter(product => 
      product.name.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery) ||
      product.category.toLowerCase().includes(lowerQuery) ||
      (product.tag && product.tag.toLowerCase().includes(lowerQuery))
    );
  };

  const value = {
    allProducts,
    searchQuery,
    setSearchQuery,
    searchProducts,
  };

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
};

