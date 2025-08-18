import React, { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Zap, Star, ShoppingCart } from "lucide-react";

export default function FuturisticProductCards() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.1 });

  // Featured Collection Products
  const featuredProducts = [
    { id: 1, name: "Quantum Cotton Tee", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop", originalPrice: 29.99, discountPrice: 19.99, discount: 33, rating: 4.8 },
    { id: 2, name: "Neo Denim Jacket", image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=400&fit=crop", originalPrice: 79.99, discountPrice: 59.99, discount: 25, rating: 4.9 },
    { id: 3, name: "Cyber Running Pods", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop", originalPrice: 89.99, discountPrice: 69.99, discount: 22, rating: 4.7 },
    { id: 4, name: "Neural Headphones", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop", originalPrice: 199.99, discountPrice: 149.99, discount: 25, rating: 4.9 },
    { id: 5, name: "Holographic Wallet", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop", originalPrice: 49.99, discountPrice: 34.99, discount: 30, rating: 4.6 },
    { id: 1, name: "Quantum Cotton Tee", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop", originalPrice: 29.99, discountPrice: 19.99, discount: 33, rating: 4.8 },
    { id: 2, name: "Neo Denim Jacket", image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=400&fit=crop", originalPrice: 79.99, discountPrice: 59.99, discount: 25, rating: 4.9 },
    { id: 3, name: "Cyber Running Pods", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop", originalPrice: 89.99, discountPrice: 69.99, discount: 22, rating: 4.7 },
    { id: 4, name: "Neural Headphones", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop", originalPrice: 199.99, discountPrice: 149.99, discount: 25, rating: 4.9 },
    { id: 5, name: "Holographic Wallet", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop", originalPrice: 49.99, discountPrice: 34.99, discount: 30, rating: 4.6 },
  ];

  // Premium Collection Products
  const premiumProducts = [
    { id: 101, name: "Time Sync Watch", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop", originalPrice: 299.99, discountPrice: 199.99, discount: 33, rating: 4.8 },
    { id: 102, name: "Portal Pack Pro", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop", originalPrice: 69.99, discountPrice: 49.99, discount: 29, rating: 4.7 },
    { id: 103, name: "Matrix Shades", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop", originalPrice: 39.99, discountPrice: 24.99, discount: 37, rating: 4.5 },
    { id: 104, name: "Precision X Mouse", image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop", originalPrice: 59.99, discountPrice: 39.99, discount: 33, rating: 4.8 },
    { id: 105, name: "Energy Brew Cup", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=400&h=400&fit=crop", originalPrice: 19.99, discountPrice: 12.99, discount: 35, rating: 4.4 },
  ];

  // Navigation states
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [premiumIndex, setPremiumIndex] = useState(0);

  // Responsive cards
  const getCardsToShow = () => {
    if (typeof window !== "undefined") {
      const width = window.innerWidth;
      if (width < 640) return 1;
      if (width < 768) return 2;
      if (width < 1024) return 3;
      if (width < 1280) return 4;
      return 5;
    }
    return 5;
  };

  const [cardsToShow, setCardsToShow] = useState(getCardsToShow());

  useEffect(() => {
    const handleResize = () => setCardsToShow(getCardsToShow());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Navigation functions
  const nextFeatured = () => {
    setFeaturedIndex((prev) => (prev >= featuredProducts.length - cardsToShow ? 0 : prev + 1));
  };
  const prevFeatured = () => {
    setFeaturedIndex((prev) => (prev <= 0 ? featuredProducts.length - cardsToShow : prev - 1));
  };
  const nextPremium = () => {
    setPremiumIndex((prev) => (prev >= premiumProducts.length - cardsToShow ? 0 : prev + 1));
  };
  const prevPremium = () => {
    setPremiumIndex((prev) => (prev <= 0 ? premiumProducts.length - cardsToShow : prev - 1));
  };

  const ProductCard = ({ product, index }) => (
    <motion.div
      key={product.id}
      className="group relative flex-shrink-0"
      initial={{ opacity: 0, y: 100, rotateX: -15 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10, rotateX: 5, rotateY: 5 }}
      style={{
        width: cardsToShow === 1 ? "280px" : `${100 / cardsToShow}%`,
        minWidth: cardsToShow === 1 ? "280px" : "200px",
        maxWidth: cardsToShow === 1 ? "280px" : "none",
      }}
    >
      <div className="relative bg-gradient-to-br from-white/5 via-white/10 to-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl group-hover:shadow-cyan-500/20 transition-all duration-500 mx-2">
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
        <motion.div
          className="absolute top-3 right-3 z-10 bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs sm:text-sm font-bold px-2 sm:px-3 py-1 rounded-full shadow-lg"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: index * 0.1 + 0.5, type: "spring" }}
        >
          <Zap className="w-3 h-3 inline mr-1" />-{product.discount}%
        </motion.div>

        <div className="relative h-32 sm:h-40 lg:h-48 overflow-hidden">
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            whileHover={{ scale: 1.15 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>

        <div className="p-3 sm:p-4 lg:p-5 space-y-2 sm:space-y-3">
          <h3 className="text-white text-sm sm:text-base lg:text-lg font-bold group-hover:text-cyan-300 transition-colors line-clamp-2">{product.name}</h3>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 fill-current" />
            <span className="text-yellow-400 text-xs sm:text-sm font-medium">{product.rating}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-green-400 text-lg sm:text-xl lg:text-2xl font-black">${product.discountPrice}</span>
              <span className="text-gray-400 text-xs sm:text-sm line-through">${product.originalPrice}</span>
            </div>
          </div>
          <div className="flex gap-2 pt-2">
            <motion.button
              onClick={() => window.location.href = "tel:+1234567890"}
              className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs sm:text-sm font-bold py-2 px-3 rounded-xl hover:shadow-lg hover:shadow-green-500/30 transition-all duration-300 flex items-center justify-center gap-1"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              📞 Call
            </motion.button>
            <motion.button
              onClick={() => alert(`Added ${product.name} to cart!`)}
              className="flex-1 bg-gradient-to-r from-purple-500 to-pink-600 text-white text-xs sm:text-sm font-bold py-2 px-3 rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 flex items-center justify-center gap-1"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingCart className="w-3 h-3 sm:w-4 sm:h-4" /> Buy
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div ref={ref} className="w-full min-h-screen p-4 sm:p-6 lg:p-8 overflow-hidden relative">
      <div className="space-y-12 max-w-7xl mx-auto">
        {/* Featured Collection */}
        <div className="relative">
          <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-6 text-center">
            Featured Collection
          </h2>
          <motion.button onClick={prevFeatured} className="absolute left-0 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-full shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 group" whileHover={{ scale: 1.1, x: -5 }} whileTap={{ scale: 0.9 }}>
            <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6 text-white group-hover:text-cyan-200" />
          </motion.button>
          <motion.button onClick={nextFeatured} className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-full shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 group" whileHover={{ scale: 1.1, x: 5 }} whileTap={{ scale: 0.9 }}>
            <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6 text-white group-hover:text-cyan-200" />
          </motion.button>
          <div className={`flex px-8 sm:px-12 lg:px-16 overflow-hidden ${cardsToShow === 1 ? 'justify-center' : ''}`}>
            {featuredProducts.slice(featuredIndex, featuredIndex + cardsToShow).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>

        {/* Premium Collection */}
        <div className="relative">
          <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-6 text-center">
            Premium Collection
          </h2>
          <motion.button onClick={prevPremium} className="absolute left-0 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 group" whileHover={{ scale: 1.1, x: -5 }} whileTap={{ scale: 0.9 }}>
            <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6 text-white group-hover:text-purple-200" />
          </motion.button>
          <motion.button onClick={nextPremium} className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 group" whileHover={{ scale: 1.1, x: 5 }} whileTap={{ scale: 0.9 }}>
            <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6 text-white group-hover:text-purple-200" />
          </motion.button>
          <div className={`flex px-8 sm:px-12 lg:px-16 overflow-hidden ${cardsToShow === 1 ? 'justify-center' : ''}`}>
            {premiumProducts.slice(premiumIndex, premiumIndex + cardsToShow).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
