import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import PageHeader from "../components/PageHeader.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { orderAPI } from "../api/services.js";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  address: "",
  city: "",
  state: "",
  zip: "",
  country: "India",
};

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    ...initialForm,
    fullName: user?.name || "",
    email: user?.email || "",
  });
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [submitting, setSubmitting] = useState(false);

  const shippingPrice = totalPrice > 5000 ? 0 : 250;
  const taxPrice = Math.round(totalPrice * 0.18);
  const grandTotal = totalPrice + shippingPrice + taxPrice;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
  e.preventDefault();

  if (items.length === 0) {
    return toast.error("Your cart is empty");
  }

  setSubmitting(true);

  try {
    // Order Payload
    const payload = {
      items: items.map((item) => ({
        product: item.productId,
        quantity: item.quantity,
      })),
      shippingAddress: form,
      paymentMethod,
    };

    // Create Order
    const orderRes = await orderAPI.create(payload);

    if (!orderRes.data.success) {
      throw new Error("Failed to create order");
    }

    const order = orderRes.data.data;

    // Cash On Delivery
    if (paymentMethod === "COD") {
      toast.success(`Order ${order.orderNumber} placed successfully!`);
      clearCart();
      navigate("/profile");
      return;
    }

    // Create Razorpay Order
    const razorpayRes = await orderAPI.createRazorpayOrder({
      orderId: order._id,
    });

    if (!razorpayRes.data.success) {
      throw new Error("Failed to create Razorpay order");
    }

    const razorpayOrder = razorpayRes.data.order;

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      name: "VoltCart",
      description: "Order Payment",
      order_id: razorpayOrder.id,

      prefill: {
        name: form.fullName,
        email: form.email,
        contact: form.phone,
      },

      notes: {
        address: `${form.address}, ${form.city}, ${form.state}`,
      },

      theme: {
        color: "#2563eb",
      },

      handler: async function (response) {
  try {
    const verifyRes = await orderAPI.verifyPayment({
      orderId: order._id,
      razorpay_order_id: response.razorpay_order_id,
      razorpay_payment_id: response.razorpay_payment_id,
      razorpay_signature: response.razorpay_signature,
    });

    if (verifyRes.data.success) {
      toast.success("Payment Successful!");

      clearCart();

      navigate("/profile");
    } else {
      toast.error("Payment verification failed");
    }
  } catch (err) {
  console.log("Full Error:", err);
  console.log("Response:", err.response);
  console.log("Data:", err.response?.data);

  toast.error(
    err.response?.data?.message ||
    err.message ||
    "Failed to place order"
  );
}
},
    };

    const razorpay = new window.Razorpay(options);

    razorpay.on("payment.failed", function (response) {
  console.error(response.error);

  toast.error(
    response.error.description || "Payment Failed"
  );
});

    razorpay.open();
  } catch (err) {
    console.error(err);

    toast.error(
      err.response?.data?.message ||
      err.message ||
      "Failed to place order"
    );
  } finally {
    setSubmitting(false);
  }
};
  if (items.length === 0) {
    return (
      <div className="text-center py-24">
        <p className="text-primary/60 mb-6">Your cart is empty.</p>
        <Link to="/shop" className="btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div>
      <PageHeader eyebrow="Checkout" title="Complete Your Order" />
      <section className="section-pad">
        <div className="container-x grid grid-cols-1 lg:grid-cols-3 gap-10">
          <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-primary/10 rounded-2xl p-6">
              <h3 className="font-semibold text-primary mb-4">Shipping Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input required name="fullName" value={form.fullName} onChange={handleChange} placeholder="Full Name" className="input" />
                <input required type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email" className="input" />
                <input required name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="input" />
                <input name="company" value={form.company} onChange={handleChange} placeholder="Company (optional)" className="input" />
                <input required name="address" value={form.address} onChange={handleChange} placeholder="Address" className="input sm:col-span-2" />
                <input required name="city" value={form.city} onChange={handleChange} placeholder="City" className="input" />
                <input required name="state" value={form.state} onChange={handleChange} placeholder="State" className="input" />
                <input required name="zip" value={form.zip} onChange={handleChange} placeholder="PIN Code" className="input" />
                <input required name="country" value={form.country} onChange={handleChange} placeholder="Country" className="input" />
              </div>
            </div>

            <div className="bg-white border border-primary/10 rounded-2xl p-6">
              <h3 className="font-semibold text-primary mb-4">Payment Method</h3>
              <div className="grid grid-cols-2 gap-3">
                {["COD", "Card", "UPI", "BankTransfer"].map((method) => (
                  <button
                    type="button"
                    key={method}
                    onClick={() => setPaymentMethod(method)}
                    className={`border rounded-xl py-3 text-sm font-medium ${
                      paymentMethod === method ? "border-accent text-accent bg-accent/5" : "border-primary/15 text-primary/70"
                    }`}
                  >
                    {method === "COD" ? "Cash on Delivery" : method}
                  </button>
                ))}
              </div>
            </div>

            <button disabled={submitting} type="submit" className="btn-primary w-full">
              {submitting ? "Placing Order..." : "Place Order"}
            </button>
          </form>

          <div className="bg-white border border-primary/10 rounded-2xl p-6 h-fit">
            <h3 className="font-semibold text-primary mb-4">Order Summary</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto mb-4">
              {items.map((item) => (
                <div key={item.productId} className="flex justify-between text-sm">
                  <span className="text-primary/70">{item.name} × {item.quantity}</span>
                  <span className="font-medium text-primary">₹{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-primary/10 pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-primary/70"><span>Subtotal</span><span>₹{totalPrice.toLocaleString()}</span></div>
              <div className="flex justify-between text-primary/70"><span>Shipping</span><span>{shippingPrice === 0 ? "Free" : `₹${shippingPrice}`}</span></div>
              <div className="flex justify-between text-primary/70"><span>Tax (18%)</span><span>₹{taxPrice.toLocaleString()}</span></div>
              <div className="flex justify-between font-bold text-primary text-base pt-2 border-t border-primary/10">
                <span>Total</span><span>₹{grandTotal.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Checkout;



