import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiBox, FiTag, FiShoppingBag, FiMail, FiFileText, FiDollarSign } from "react-icons/fi";
import AdminLayout from "../../components/AdminLayout.jsx";
import Loader from "../../components/Loader.jsx";
import { productAPI, categoryAPI, orderAPI, contactAPI, quoteAPI } from "../../api/services.js";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [products, categories, orders, contacts, quotes] = await Promise.all([
          productAPI.getAll({ all: true, limit: 1 }),
          categoryAPI.getAll({ all: true }),
          orderAPI.getAll({ limit: 5 }),
          contactAPI.getAll(),
          quoteAPI.getAll(),
        ]);

        const totalRevenue = orders.data.data.reduce((sum, o) => sum + o.totalAmount, 0);

        setStats({
          products: products.data.total,
          categories: categories.data.count,
          orders: orders.data.total,
          contacts: contacts.data.count,
          quotes: quotes.data.count,
          revenue: totalRevenue,
        });
        setRecentOrders(orders.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const cards = stats
    ? [
        { label: "Products", value: stats.products, icon: FiBox, to: "/admin/products" },
        { label: "Categories", value: stats.categories, icon: FiTag, to: "/admin/categories" },
        { label: "Orders", value: stats.orders, icon: FiShoppingBag, to: "/admin/orders" },
        { label: "Quote Requests", value: stats.quotes, icon: FiFileText, to: "/admin/quotes" },
        { label: "Messages", value: stats.contacts, icon: FiMail, to: "/admin/messages" },
        { label: "Revenue (recent)", value: `₹${stats.revenue.toLocaleString()}`, icon: FiDollarSign, to: "/admin/orders" },
      ]
    : [];

  return (
    <AdminLayout title="Dashboard">
      {loading ? (
        <Loader full />
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {cards.map(({ label, value, icon: Icon, to }) => (
              <Link key={label} to={to} className="bg-white rounded-2xl border border-primary/10 p-6 hover:shadow-card transition-shadow">
                <div className="h-11 w-11 rounded-xl bg-primary-50 text-accent flex items-center justify-center mb-4">
                  <Icon size={20} />
                </div>
                <p className="text-2xl font-extrabold text-primary">{value}</p>
                <p className="text-sm text-primary/60 mt-1">{label}</p>
              </Link>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-primary/10 p-6">
            <h3 className="font-semibold text-primary mb-4">Recent Orders</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-primary/50 border-b border-primary/10">
                    <th className="pb-3">Order #</th>
                    <th className="pb-3">Customer</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order._id} className="border-b border-primary/5">
                      <td className="py-3">
                        <Link to={`/admin/orders/${order._id}`} className="text-accent font-medium">#{order.orderNumber}</Link>
                      </td>
                      <td className="py-3 text-primary/70">{order.shippingAddress?.fullName}</td>
                      <td className="py-3 text-primary/70">{order.status}</td>
                      <td className="py-3 font-medium text-primary">₹{order.totalAmount.toLocaleString()}</td>
                    </tr>
                  ))}
                  {recentOrders.length === 0 && (
                    <tr><td colSpan={4} className="py-6 text-center text-primary/40">No orders yet</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </AdminLayout>
  );
};

export default Dashboard;
