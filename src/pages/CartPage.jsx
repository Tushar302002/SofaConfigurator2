import React, { useState } from "react";
import { Trash2, ShoppingBag, Truck, CreditCard, ChevronRight, Minus, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";


const CartPage = () => {
  // Initial cart data with state
  const initialCartItems = [
    { id: 1, name: "Modern Leather Sofa", price: 1200, quantity: 1, color: "Brown", image: "🛋️" },
    { id: 2, name: "Corner Sectional Sofa", price: 1800, quantity: 2, color: "Navy Blue", image: "🛏️" },
    { id: 3, name: "Velvet Loveseat", price: 950, quantity: 1, color: "Emerald Green", image: "🪑" },
  ];

  const [cartItems, setCartItems] = useState(initialCartItems);

  const navigate = useNavigate();


  // Update quantity
  const updateQuantity = (id, change) => {
    setCartItems(prevItems =>
      prevItems.map(item => {
        if (item.id === id) {
          const newQuantity = Math.max(1, item.quantity + change);
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  // Remove item from cart
  const removeItem = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  // Calculate totals
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const shipping = subtotal > -1 ? 0 : 49.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-stone-50 py-10 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-stone-800 flex items-center gap-3">
            <ShoppingBag className="text-amber-600" size={36} />
            Your Shopping Cart
          </h1>
          <p className="text-stone-600 mt-2 text-lg">Review your items and proceed to checkout</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items Section */}
          <div className="flex-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-stone-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-stone-800 flex items-center gap-2">
                  <span className="bg-amber-100 text-amber-800 p-2 rounded-lg">
                    <ShoppingBag size={20} />
                  </span>
                  Cart Items ({cartItems.length})
                </h2>
                <button
                  onClick={() => navigate("/")}   // 👈 Go back home
                  className="text-sm text-amber-700 hover:text-amber-800 font-medium flex items-center gap-1 group"
                >
                  Continue Shopping
                  <ChevronRight size={18} className="inline group-hover:translate-x-1 transition-transform" />
                </button>

              </div>

              <div className="space-y-6">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="group flex flex-col sm:flex-row items-start sm:items-center gap-6 p-6 rounded-xl border border-stone-100 hover:border-amber-300 hover:bg-amber-50/50 transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    <div className="flex items-start sm:items-center gap-5 flex-1 min-w-0">
                      <div className="bg-amber-100 text-amber-800 text-3xl p-5 rounded-xl flex-shrink-0">
                        {item.image}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-xl font-bold text-stone-800 mb-1">
                          {item.name}
                        </h3>
                        <div className="flex items-center gap-5 mb-4">
                          <div className="flex items-center gap-2">
                            <span className="text-base font-medium text-stone-700">Color:</span>
                            <span className="text-base text-stone-600">{item.color}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-base font-medium text-stone-700">Price:</span>
                            <span className="text-base text-stone-600">${item.price.toLocaleString()}</span>
                          </div>
                        </div>

                        {/* Quantity Controls - Improved */}
                        <div className="flex items-center gap-4">
                          <span className="text-base font-medium text-stone-700">Quantity:</span>
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-amber-300 text-amber-700 hover:bg-amber-100 hover:border-amber-400 transition-all active:scale-95"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={18} />
                            </button>
                            <span className="text-xl font-bold text-stone-800 min-w-8 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-amber-300 text-amber-700 hover:bg-amber-100 hover:border-amber-400 transition-all active:scale-95"
                              aria-label="Increase quantity"
                            >
                              <Plus size={18} />
                            </button>
                          </div>
                          <span className="text-base text-stone-500 ml-4">
                            (${(item.price * item.quantity).toLocaleString()} total)
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-4 sm:pt-0 border-t sm:border-t-0 border-stone-100">
                      <div className="text-right">
                        <p className="text-base font-medium text-stone-700 mb-1">Item Total</p>
                        <p className="text-2xl font-bold text-amber-700">
                          ${(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="flex items-center justify-center w-12 h-12 rounded-full bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-700 transition-all hover:scale-110 active:scale-95 group"
                        aria-label="Remove item"
                      >
                        <Trash2 size={22} />
                        <span className="sr-only">Remove {item.name}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="mt-10 pt-8 border-t border-stone-200">
                <h3 className="text-2xl font-bold text-stone-800 mb-6">Order Summary</h3>
                <div className="space-y-5">
                  <div className="flex justify-between items-center py-2">
                    <span className="text-lg text-stone-700">Subtotal</span>
                    <span className="text-xl font-semibold text-stone-800">
                      ${subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-lg text-stone-700">Shipping</span>
                    <span className={`text-xl font-semibold ${shipping === 0 ? "text-green-600" : "text-stone-800"}`}>
                      {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-lg text-stone-700">Tax</span>
                    <span className="text-xl font-semibold text-stone-800">
                      ${tax.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-6 border-t-2 border-stone-300">
                    <span className="text-2xl font-bold text-stone-900">Total Amount</span>
                    <span className="text-3xl font-bold text-amber-700">
                      ${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Checkout Section */}
          <div className="lg:w-96">
            <div className="sticky top-8">
              {/* Shipping Details */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-stone-100 mb-6">
                <h2 className="text-2xl font-bold text-stone-800 mb-6 flex items-center gap-3">
                  <span className="bg-blue-100 text-blue-800 p-3 rounded-xl">
                    <Truck size={22} />
                  </span>
                  Shipping Details
                </h2>
                <form className="space-y-5">
                  <div>
                    <label className="block text-base font-semibold text-stone-800 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="w-full border-2 border-stone-200 rounded-xl px-4 py-3.5 text-stone-700 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition text-lg"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-base font-semibold text-stone-800 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="w-full border-2 border-stone-200 rounded-xl px-4 py-3.5 text-stone-700 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition text-lg"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-base font-semibold text-stone-800 mb-2">
                      Shipping Address
                    </label>
                    <textarea
                      className="w-full border-2 border-stone-200 rounded-xl px-4 py-3.5 text-stone-700 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition text-lg resize-none"
                      rows="3"
                      placeholder="123 Main Street, City, Country"
                    ></textarea>
                  </div>
                  <div>
                    <label className="block text-base font-semibold text-stone-800 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="w-full border-2 border-stone-200 rounded-xl px-4 py-3.5 text-stone-700 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition text-lg"
                      placeholder="+1 234 567 890"
                    />
                  </div>
                </form>
              </div>

              {/* Payment & Checkout */}
              <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl shadow-xl p-6">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <CreditCard size={26} />
                  </div>
                  Secure Checkout
                </h2>

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-amber-100 text-lg">
                    <span>Items Total</span>
                    <span className="font-medium">${subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-amber-100 text-lg">
                    <span>Shipping</span>
                    <span className="font-medium">
                      {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-amber-100 text-lg">
                    <span>Estimated Tax</span>
                    <span className="font-medium">${tax.toFixed(2)}</span>
                  </div>
                  <div className="pt-5 border-t border-amber-400/50">
                    <div className="flex justify-between text-white font-bold text-2xl">
                      <span>Order Total</span>
                      <span>${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-white text-amber-700 py-5 rounded-xl font-bold text-xl hover:bg-amber-50 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-2xl flex items-center justify-center gap-3"
                >
                  <CreditCard size={24} />
                  Proceed to Payment
                </button>

                <div className="text-center mt-6 pt-6 border-t border-amber-400/30">
                  <div className="flex items-center justify-center gap-2 text-amber-200 text-base">
                    <div className="bg-white/20 p-1.5 rounded">🔒</div>
                    <span>256-bit SSL encryption • Safe & Secure</span>
                  </div>
                  <p className="text-amber-100 text-sm mt-3">
                    Your payment information is encrypted and secure
                  </p>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="mt-8 grid grid-cols-3 gap-5">
                <div className="bg-white p-4 rounded-xl text-center border-2 border-green-100 shadow-sm">
                  <div className="text-green-600 text-2xl font-bold mb-2">✓</div>
                  <p className="text-sm font-semibold text-stone-800">Free Shipping</p>
                  <p className="text-xs text-stone-500 mt-1">Orders over $500</p>
                </div>
                <div className="bg-white p-4 rounded-xl text-center border-2 border-blue-100 shadow-sm">
                  <div className="text-blue-600 text-2xl font-bold mb-2">↻</div>
                  <p className="text-sm font-semibold text-stone-800">30-Day Returns</p>
                  <p className="text-xs text-stone-500 mt-1">Easy returns</p>
                </div>
                <div className="bg-white p-4 rounded-xl text-center border-2 border-purple-100 shadow-sm">
                  <div className="text-purple-600 text-2xl font-bold mb-2">🔒</div>
                  <p className="text-sm font-semibold text-stone-800">Secure Checkout</p>
                  <p className="text-xs text-stone-500 mt-1">256-bit SSL</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;