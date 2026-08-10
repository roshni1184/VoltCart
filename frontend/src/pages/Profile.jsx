import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import PageHeader from "../components/PageHeader.jsx";
import Loader from "../components/Loader.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { orderAPI } from "../api/services.js";

const statusColor = {
  Pending: "bg-yellow-100 text-yellow-700",
  Processing: "bg-blue-100 text-blue-700",
  Shipped: "bg-purple-100 text-purple-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [tab, setTab] = useState("orders");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: user?.name || "", phone: "", company: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    orderAPI
      .getMy()
      .then((res) => setOrders(res.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile(form);
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <PageHeader eyebrow="My Account" title={`Hi, ${user?.name?.split(" ")[0]}`} />
      <section className="section-pad">
        <div className="container-x">
          <div className="flex gap-3 mb-8">
            <button onClick={() => setTab("orders")} className={`px-5 py-2.5 rounded-full text-sm font-medium ${tab === "orders" ? "bg-primary text-white" : "bg-primary-50 text-primary/70"}`}>
              My Orders
            </button>
            <button onClick={() => setTab("settings")} className={`px-5 py-2.5 rounded-full text-sm font-medium ${tab === "settings" ? "bg-primary text-white" : "bg-primary-50 text-primary/70"}`}>
              Account Settings
            </button>
          </div>

          {tab === "orders" ? (
            loading ? (
              <Loader />
            ) : orders.length === 0 ? (
              <p className="text-primary/50">You haven't placed any orders yet.</p>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order._id} className="bg-white border border-primary/10 rounded-2xl p-6">
                    <div className="flex flex-wrap justify-between items-center gap-2 mb-4">
                      <div>
                        <p className="font-semibold text-primary">#{order.orderNumber}</p>
                        <p className="text-xs text-primary/50">{new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusColor[order.status]}`}>
                        {order.status}
                      </span>
                    </div>
                    <div className="space-y-1 text-sm text-primary/70 mb-3">
                      {order.items.map((item, i) => (
                        <p key={i}>{item.name} × {item.quantity}</p>
                      ))}
                    </div>
                    <p className="font-bold text-primary">Total: ₹{order.totalAmount.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            )
          ) : (
            <form onSubmit={handleSave} className="bg-white border border-primary/10 rounded-2xl p-8 max-w-md space-y-5">
              <div>
                <label className="label">Full Name</label>
                <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="label">Phone</label>
                <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div>
                <label className="label">Company</label>
                <input className="input" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
              </div>
              <button disabled={saving} type="submit" className="btn-primary w-full">
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

export default Profile;
