import React, { useState } from 'react';
import { Package, Star, Tag, ShoppingBag, Eye, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';

// Simulated product catalog metadata for demo purposes
const PRODUCT_CATALOG = {
    '1092': { name: 'Quantum Pro Headphones', category: 'Electronics', price: '$249.99', rating: 4.8, reviews: 1247, image: '🎧', description: 'Premium wireless ANC headphones with spatial audio and 40-hour battery life. Trending due to a viral unboxing video.' },
    '401': { name: 'Aether Running Shoes', category: 'Footwear', price: '$189.00', rating: 4.6, reviews: 892, image: '👟', description: 'Ultra-lightweight carbon-plate running shoes. Limited edition collab driving massive demand.' },
    '88': { name: 'NovaSkin Serum 30ml', category: 'Beauty', price: '$64.50', rating: 4.9, reviews: 3201, image: '✨', description: 'Hyaluronic acid + retinol serum. Went viral after celebrity endorsement on social media.' },
    '42': { name: 'Eclipse Smart Watch', category: 'Wearables', price: '$399.00', rating: 4.7, reviews: 2089, image: '⌚', description: 'Next-gen health monitoring smartwatch with ECG and blood oxygen. Flash sale triggered herd behavior.' },
    '7': { name: 'CloudRest Memory Pillow', category: 'Home', price: '$79.99', rating: 4.5, reviews: 567, image: '☁️', description: 'Ergonomic cooling memory foam pillow. Featured in a top sleep-tech roundup article.' },
    '15': { name: 'BrewMaster Coffee Machine', category: 'Kitchen', price: '$329.00', rating: 4.4, reviews: 1455, image: '☕', description: 'Barista-grade espresso machine with smart grinder. Holiday season demand spike detected.' },
};

const getProductMeta = (productId) => {
    return PRODUCT_CATALOG[productId] || {
        name: `Product ${productId}`,
        category: 'General',
        price: `$${(Math.random() * 200 + 20).toFixed(2)}`,
        rating: (Math.random() * 1.5 + 3.5).toFixed(1),
        reviews: Math.floor(Math.random() * 2000 + 100),
        image: '📦',
        description: `A trending product currently experiencing unusual traffic surge. Product ID #${productId} is being monitored for herd behavior patterns.`
    };
};

const StarRating = ({ rating }) => {
    const full = Math.floor(rating);
    const hasHalf = rating - full >= 0.3;
    return (
        <div className="flex items-center space-x-0.5">
            {[...Array(5)].map((_, i) => (
                <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${i < full ? 'text-amber-400 fill-amber-400' : (i === full && hasHalf) ? 'text-amber-400 fill-amber-400/50' : 'text-slate-600'}`}
                />
            ))}
            <span className="text-xs text-slate-400 ml-1.5 font-semibold">{rating}</span>
        </div>
    );
};

const ProductSummary = ({ products }) => {
    const [expandedId, setExpandedId] = useState(null);

    if (!products || products.length === 0) return null;

    const displayProducts = products.slice(0, 6);

    return (
        <div className="mt-12 mb-8">
            <h3 className="text-2xl font-display font-bold text-slate-200 mb-6 flex items-center">
                <span className="w-1.5 h-6 bg-violet-500 rounded-full mr-3 shadow-[0_0_8px_rgba(139,92,246,0.8)]"></span>
                Product Intelligence Summary
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {displayProducts.map((product) => {
                    const meta = getProductMeta(product.product_id);
                    const isExpanded = expandedId === product.product_id;

                    return (
                        <div
                            key={`summary-${product.product_id}`}
                            className="rounded-2xl border border-slate-700/60 bg-slate-900/60 backdrop-blur-xl overflow-hidden transition-all duration-300 hover:border-violet-500/30 hover:shadow-[0_8px_30px_-10px_rgba(139,92,246,0.25)]"
                        >
                            {/* Header */}
                            <div className="p-5 pb-3">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center space-x-3">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 border border-violet-500/30 text-2xl shadow-inner">
                                            {meta.image}
                                        </div>
                                        <div>
                                            <h4 className="text-base font-display font-bold text-white leading-tight">{meta.name}</h4>
                                            <div className="flex items-center mt-1 space-x-2">
                                                <span className="text-xs bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full border border-slate-700 font-medium flex items-center">
                                                    <Tag className="h-3 w-3 mr-1 text-violet-400" />{meta.category}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <span className="text-lg font-display font-extrabold text-emerald-400">{meta.price}</span>
                                </div>

                                {/* Stats Row */}
                                <div className="mt-4 grid grid-cols-3 gap-3">
                                    <div className="bg-slate-950/50 rounded-lg p-2.5 border border-slate-800 text-center">
                                        <div className="flex items-center justify-center text-slate-400 mb-0.5">
                                            <Eye className="h-3 w-3 mr-1" />
                                            <span className="text-[10px] uppercase tracking-wider font-bold">Views</span>
                                        </div>
                                        <p className="text-sm font-bold text-white">{product.current_count}</p>
                                    </div>
                                    <div className="bg-slate-950/50 rounded-lg p-2.5 border border-slate-800 text-center">
                                        <div className="flex items-center justify-center text-slate-400 mb-0.5">
                                            <Sparkles className="h-3 w-3 mr-1" />
                                            <span className="text-[10px] uppercase tracking-wider font-bold">Z-Score</span>
                                        </div>
                                        <p className={`text-sm font-bold ${product.z_score > 3 ? 'text-rose-400' : 'text-emerald-400'}`}>{product.z_score}</p>
                                    </div>
                                    <div className="bg-slate-950/50 rounded-lg p-2.5 border border-slate-800 text-center">
                                        <div className="flex items-center justify-center text-slate-400 mb-0.5">
                                            <ShoppingBag className="h-3 w-3 mr-1" />
                                            <span className="text-[10px] uppercase tracking-wider font-bold">Reviews</span>
                                        </div>
                                        <p className="text-sm font-bold text-white">{meta.reviews.toLocaleString()}</p>
                                    </div>
                                </div>

                                <div className="mt-3">
                                    <StarRating rating={parseFloat(meta.rating)} />
                                </div>
                            </div>

                            {/* Expandable Description */}
                            <button
                                onClick={() => setExpandedId(isExpanded ? null : product.product_id)}
                                className="w-full flex items-center justify-between px-5 py-3 bg-slate-950/40 border-t border-slate-800 hover:bg-slate-800/50 transition-colors text-sm font-semibold text-slate-400 hover:text-slate-200"
                            >
                                <span>{isExpanded ? 'Hide Summary' : 'View Summary'}</span>
                                {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                            </button>

                            {isExpanded && (
                                <div className="px-5 py-4 bg-slate-950/30 border-t border-slate-800/50 animate-[fadeIn_0.2s_ease-out]">
                                    <p className="text-sm text-slate-300 leading-relaxed">{meta.description}</p>
                                    <div className="mt-3 flex space-x-2">
                                        <button className="flex-1 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-lg text-xs font-bold tracking-wide shadow-lg shadow-violet-500/20 active:scale-95 transition-all">
                                            Full Analysis
                                        </button>
                                        <button className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 rounded-lg text-xs font-semibold tracking-wide active:scale-95 transition-all">
                                            Add to Watchlist
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ProductSummary;
