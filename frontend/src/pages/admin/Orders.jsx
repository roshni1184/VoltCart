import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FiEye, FiTrash2 } from "react-icons/fi";
import AdminLayout from "../../components/AdminLayout.jsx";
import Loader from "../../components/Loader.jsx";
import { orderAPI } from "../../api/services.js";

const statusColor = {
  Pending: "bg-yellow-100 text-yellow-700",
  Processing: "bg-blue-100 text-blue-700",
  Shipped: "bg-purple-100 text-purple-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");

  const load = () => {
    setLoading(true);
    orderAPI
      .getAll({ status: statusFilter || undefined, limit: 100 })
      .then((res) => setOrders(res.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(load, [statusFilter]);

  const handleDelete = async (id) => {
    if (!confirm("Delete this order?")) return;
    try {
      await orderAPI.remove(id);
      toast.success("Order deleted");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete");
    }
  };

  return (
    <AdminLayout title="Orders">
      <div className="flex justify-end mb-6">
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input w-48">
          <option value="">All Statuses</option>
          {["Pending", "Processing", "Shipped", "Delivered", "Cancelled"].map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <Loader full />
      ) : (
        <div className="bg-white rounded-2xl border border-primary/10 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-primary/50 border-b border-primary/10">
                <th className="p-4">Order #</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Date</th>
                <th className="p-4">Status</th>
                <th className="p-4">Total</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id} className="border-b border-primary/5">
                  <td className="p-4 font-medium text-primary">#{order.orderNumber}</td>
                  <td className="p-4 text-primary/70">{order.shippingAddress?.fullName}</td>
                  <td className="p-4 text-primary/70">{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="p-4">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColor[order.status]}`}>{order.status}</span>
                  </td>
                  <td className="p-4 font-medium text-primary">₹{order.totalAmount.toLocaleString()}</td>
                  <td className="p-4">
                    <div className="flex justify-end gap-3">
                      <Link to={`/admin/orders/${order._id}`} className="text-primary/60 hover:text-accent"><FiEye size={16} /></Link>
                      <button onClick={() => handleDelete(order._id)} className="text-red-500 hover:text-red-600"><FiTrash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr><td colSpan={6} className="p-8 text-center text-primary/40">No orders found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminOrders;
