import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import AdminLayout from "../../components/AdminLayout.jsx";
import Loader from "../../components/Loader.jsx";
import { productAPI } from "../../api/services.js";

const PLACEHOLDER = "https://placehold.co/80x80/f4f6f9/425981?text=B";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    productAPI
      .getAll({ all: true, limit: 100 })
      .then((res) => setProducts(res.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this product?")) return;
    try {
      await productAPI.remove(id);
      toast.success("Product deleted");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete");
    }
  };

  return (
    <AdminLayout title="Products">
      <div className="flex justify-end mb-6">
        <Link to="/admin/products/new" className="btn-primary text-sm">
          <FiPlus /> Add Product
        </Link>
      </div>

      {loading ? (
        <Loader full />
      ) : (
        <div className="bg-white rounded-2xl border border-primary/10 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-primary/50 border-b border-primary/10">
                <th className="p-4">Product</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id} className="border-b border-primary/5">
                  <td className="p-4 flex items-center gap-3">
                    <img src={p.images?.[0]?.url || PLACEHOLDER} alt="" className="h-10 w-10 rounded-lg object-cover bg-primary-50" />
                    <span className="font-medium text-primary">{p.name}</span>
                  </td>
                  <td className="p-4 text-primary/70">{p.category?.name}</td>
                  <td className="p-4 text-primary/70">₹{p.price}</td>
                  <td className="p-4 text-primary/70">{p.stock}</td>
                  <td className="p-4">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${p.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                      {p.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex justify-end gap-3">
                      <Link to={`/admin/products/${p._id}/edit`} className="text-primary/60 hover:text-accent"><FiEdit2 size={16} /></Link>
                      <button onClick={() => handleDelete(p._id)} className="text-red-500 hover:text-red-600"><FiTrash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr><td colSpan={6} className="p-8 text-center text-primary/40">No products found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminProducts;
