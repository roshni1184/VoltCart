import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import AdminLayout from "../../components/AdminLayout.jsx";
import Loader from "../../components/Loader.jsx";
import { orderAPI } from "../../api/services.js";

const statuses = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const load = () => {
    setLoading(true);
    orderAPI
      .getOne(id)
      .then((res) => setOrder(res.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(load, [id]);

  const handleStatusChange = async (status) => {
    setUpdating(true);
    try {
      await orderAPI.updateStatus(id, { status });
      toast.success("Order status updated");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update");
    } finally {
      setUpdating(false);
    }
  };

  const togglePaid = async () => {
    setUpdating(true);
    try {
      await orderAPI.updateStatus(id, { isPaid: !order.isPaid });
      toast.success("Payment status updated");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <AdminLayout title="Order Details"><Loader full /></AdminLayout>;
  if (!order) return <AdminLayout title="Order Details"><p>Order not found</p></AdminLayout>;

  return (
    <AdminLayout title={`Order #${order.orderNumber}`}>
      <button onClick={() => navigate("/admin/orders")} className="text-sm text-accent mb-6">← Back to Orders</button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-primary/10 p-6">
            <h3 className="font-semibold text-primary mb-4">Items</h3>
            <div className="space-y-3">
              {order.items.map((item, i) => (
                <div key={i} className="flex justify-between text-sm border-b border-primary/5 pb-3">
                  <span className="text-primary/70">{item.name} × {item.quantity}</span>
                  <span className="font-medium text-primary">₹{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-1 text-sm">
              <div className="flex justify-between text-primary/70"><span>Items</span><span>₹{order.itemsPrice.toLocaleString()}</span></div>
              <div className="flex justify-between text-primary/70"><span>Shipping</span><span>₹{order.shippingPrice.toLocaleString()}</span></div>
              <div className="flex justify-between text-primary/70"><span>Tax</span><span>₹{order.taxPrice.toLocaleString()}</span></div>
              <div className="flex justify-between font-bold text-primary pt-2 border-t border-primary/10"><span>Total</span><span>₹{order.totalAmount.toLocaleString()}</span></div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-primary/10 p-6">
            <h3 className="font-semibold text-primary mb-4">Shipping Address</h3>
            <div className="text-sm text-primary/70 space-y-1">
              <p className="font-medium text-primary">{order.shippingAddress.fullName}</p>
              <p>{order.shippingAddress.email} · {order.shippingAddress.phone}</p>
              {order.shippingAddress.company && <p>{order.shippingAddress.company}</p>}
              <p>{order.shippingAddress.address}</p>
              <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
              <p>{order.shippingAddress.country}</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-primary/10 p-6">
            <h3 className="font-semibold text-primary mb-4">Order Status</h3>
            <select
              disabled={updating}
              value={order.status}
              onChange={(e) => handleStatusChange(e.target.value)}
              className="input"
            >
              {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>

            <div className="flex items-center justify-between mt-5">
              <span className="text-sm text-primary/70">Payment Received</span>
              <button
                disabled={updating}
                onClick={togglePaid}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full ${order.isPaid ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}
              >
                {order.isPaid ? "Paid" : "Mark as Paid"}
              </button>
            </div>
            <p className="text-xs text-primary/40 mt-3">Payment Method: {order.paymentMethod}</p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default OrderDetails;
