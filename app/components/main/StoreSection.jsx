// app/components/StoreSection.jsx
"use client";

import React, { useState } from 'react';
// import { useApp } from '@/context/AppContext'; 
import Button from '@/app/components/ui/Button';
import Input from '@/app/components/ui/Input';
import Select from '@/app/components/ui/Select';
import EmptyState from '@/app/components/ui/EmptyState';
// import ProductCard from './ProductCard'; // Component for individual product card

const productCategories = [
    { value: 'toys', label: '🧸 Toys & Plush' },
    { value: 'games', label: '🎮 Educational Games' },
    { value: 'crafts', label: '🎨 Art & Crafts' },
    { value: 'digital', label: '💻 Digital & Tech' },
    { value: 'science', label: '🔬 Science & Learning' },
    { value: 'books', label: '📚 Books & Reading' },
    { value: 'learning', label: '🎓 Educational Tools' },
    { value: 'outdoor', label: '🌳 Outdoor & Sports' },
    { value: 'sports', label: '⚽ Sports Equipment' },
    { value: 'puzzles', label: '🧩 Puzzles & Brain Games' },
    { value: 'music', label: '🎵 Musical Instruments' },
];

export default function StoreSection() {
    // const { products, cart, addToCart, openCart, getFilteredProducts } = useApp(); // Uncomment when integrated
    
    // Placeholder data and functions for now
    const products = []; 
    const cart = [];
    const openCart = () => console.log("Open Cart Modal"); 
    const getFilteredProducts = () => products;
    const addToCart = () => console.log("Added to cart");
    
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');

    const filteredProducts = getFilteredProducts(searchTerm, categoryFilter);
    const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    // Tailwind conversion for the ProductCard Placeholder
    const ProductCard = ({ product, onAddToCart }) => (
        // Equivalent to .product-card
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white rounded-2xl overflow-hidden shadow-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl border-4 border-white/20">
            {/* Placeholder for .product-image */}
            <div className="text-6xl text-center py-8 bg-black/10">
                {product.category?.charAt(0).toUpperCase() || '🛍️'} 
            </div>
            {/* Equivalent to .product-content */}
            <div className="p-4 flex flex-col items-center">
                <h3 className="font-fredoka text-xl mb-1 text-white">{product.name}</h3>
                <div className="text-3xl font-bold text-teal-400 mb-4">${product.price?.toFixed(2) || '0.00'}</div>
                <Button 
                    onClick={() => onAddToCart(product.id)}
                    // Equivalent to .add-to-cart-btn
                    className="w-full py-3 px-4 rounded-xl font-bold bg-gradient-to-r from-teal-400 to-green-500 text-white transition duration-300 hover:from-teal-500 hover:to-green-600 shadow-lg hover:shadow-teal-400/50"
                >
                    <i className="fas fa-cart-plus"></i> Add to Cart
                </Button>
            </div>
        </div>
    );
    
    const renderProducts = () => {
        if (filteredProducts.length === 0) {
            return (
                <EmptyState
                    icon="🛍️"
                    title="No products available!"
                    message="Check back soon for new items or try a different filter."
                />
            );
        }

        return (
            // Equivalent to .products-grid
            <div id="productsContainer" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredProducts.map(product => (
                    <ProductCard 
                        key={product.id} 
                        product={product} 
                        onAddToCart={addToCart} 
                    />
                ))}
            </div>
        );
    };

    return (
        // Equivalent to .store-content
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            <div className="flex justify-between items-center flex-wrap gap-4">
                <h2 className="text-2xl font-fredoka text-gray-800 flex items-center gap-2">
                    <i className="fas fa-shopping-bag"></i> Kids Store
                </h2>
                {/* Equivalent to .cart-summary */}
                <div 
                    className="flex items-center gap-2 bg-gradient-to-r from-red-400 to-teal-400 text-white py-2 px-4 rounded-full font-bold cursor-pointer transition duration-300 hover:shadow-lg hover:-translate-y-0.5 shadow-red-400/30" 
                    onClick={openCart}
                >
                    {/* Equivalent to .cart-count */}
                    <span className="bg-white/30 py-0.5 px-2 rounded-full text-xs font-extrabold">{totalCartItems}</span>
                    <i className="fas fa-shopping-cart"></i>
                </div>
            </div>

            {/* Equivalent to .store-filters */}
            <div className="flex flex-col md:flex-row gap-4 p-4 rounded-xl bg-pink-50/70 border border-pink-100 shadow-sm">
                <Input
                    id="searchProducts"
                    placeholder="🔍 Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1"
                />

                <Select
                    id="productCategoryFilter"
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    options={[{ value: '', label: 'All Categories' }, ...productCategories]}
                    className="flex-1 md:flex-none w-full md:w-auto"
                />
            </div>

            {renderProducts()}

            {/* Note: CartModal integration goes in a higher-level component */}
        </div>
    );
}