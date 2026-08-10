import { Link, useNavigate } from "react-router-dom";
import { FiTrash2, FiMinus, FiPlus, FiArrowRight } from "react-icons/fi";
import PageHeader from "../components/PageHeader.jsx";
import { useCart } from "../context/CartContext.jsx";

const PLACEHOLDER = "https://placehold.co/150x150/f4f6f9/425981?text=VoltCart";

const Cart = () => {
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart();
  const navigate = useNavigate();

  return (
    <div>
      <PageHeader eyebrow="Your Cart" title="Shopping Cart" />
      <section className="section-pad">
        <div className="container-x">
          {items.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-primary/60 mb-6">Your cart is empty.</p>
              <Link to="/shop" className="btn-primary">Continue Shopping</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <div key={item.productId} className="flex gap-4 bg-white border border-primary/10 rounded-2xl p-4">
                    <img src={item.image || PLACEHOLDER} alt={item.name} className="h-24 w-24 rounded-xl object-cover bg-primary-50" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-primary">{item.name}</h3>
                      <p className="text-sm text-primary/50">₹{item.price} / unit</p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-primary/15 rounded-full">
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            className="h-8 w-8 flex items-center justify-center text-primary/70 hover:text-accent"
                          >
                            <FiMinus size={12} />
                          </button>
                          <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            className="h-8 w-8 flex items-center justify-center text-primary/70 hover:text-accent"
                          >
                            <FiPlus size={12} />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.productId)}
                          className="text-red-500 hover:text-red-600"
                        >
                          <FiTrash2 size={18} />
                        </button>
                      </div>
                    </div>
                    <div className="text-right font-semibold text-primary">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white border border-primary/10 rounded-2xl p-6 h-fit">
                <h3 className="font-semibold text-primary mb-4">Order Summary</h3>
                <div className="flex justify-between text-sm text-primary/70 mb-2">
                  <span>Subtotal</span>
                  <span>₹{totalPrice.toLocaleString()}</span>
                </div>
                <p className="text-xs text-primary/40 mb-4">Shipping & taxes calculated at checkout</p>
                <button onClick={() => navigate("/checkout")} className="btn-primary w-full">
                  Proceed to Checkout <FiArrowRight />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Cart;
