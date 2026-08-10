import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiPlus, FiEdit2, FiTrash2, FiX, FiUpload } from "react-icons/fi";
import AdminLayout from "../../components/AdminLayout.jsx";
import Loader from "../../components/Loader.jsx";
import { categoryAPI } from "../../api/services.js";

const PLACEHOLDER = "https://placehold.co/80x80/0F172A/ffffff?text=B";
const emptyForm = { name: "", description: "", isActive: true };

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const load = () => {
    setLoading(true);
    categoryAPI
      .getAll({ all: true })
      .then((res) => setCategories(res.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setFile(null);
    setShowModal(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setForm({ name: cat.name, description: cat.description || "", isActive: cat.isActive });
    setFile(null);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("description", form.description);
      fd.append("isActive", form.isActive);
      if (file) fd.append("image", file);

      if (editing) {
        await categoryAPI.update(editing._id, fd);
        toast.success("Category updated");
      } else {
        await categoryAPI.create(fd);
        toast.success("Category created");
      }
      setShowModal(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save category");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this category?")) return;
    try {
      await categoryAPI.remove(id);
      toast.success("Category deleted");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete");
    }
  };

  return (
    <AdminLayout title="Categories">
      <div className="flex justify-end mb-6">
        <button onClick={openCreate} className="btn-primary text-sm">
          <FiPlus /> Add Category
        </button>
      </div>

      {loading ? (
        <Loader full />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat) => (
            <div key={cat._id} className="bg-white rounded-2xl border border-primary/10 p-5">
              <img src={cat.image?.url || PLACEHOLDER} alt="" className="h-32 w-full rounded-xl object-cover bg-primary-50 mb-4" />
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-primary">{cat.name}</h3>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${cat.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                  {cat.isActive ? "Active" : "Inactive"}
                </span>
              </div>
              <p className="text-sm text-primary/60 mt-1 line-clamp-2">{cat.description}</p>
              <div className="flex gap-3 mt-4">
                <button onClick={() => openEdit(cat)} className="text-primary/60 hover:text-accent"><FiEdit2 size={16} /></button>
                <button onClick={() => handleDelete(cat._id)} className="text-red-500 hover:text-red-600"><FiTrash2 size={16} /></button>
              </div>
            </div>
          ))}
          {categories.length === 0 && <p className="text-primary/40 col-span-full text-center py-10">No categories yet</p>}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-5">
              <h3 className="font-semibold text-primary text-lg">{editing ? "Edit Category" : "New Category"}</h3>
              <button onClick={() => setShowModal(false)}><FiX /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Name *</label>
                <input required className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="label">Description</label>
                <textarea rows={3} className="input" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div>
                <label className="label">Image</label>
                <label className="flex items-center justify-center gap-2 border-2 border-dashed border-primary/20 rounded-xl py-4 cursor-pointer hover:border-accent text-primary/60 text-sm">
                  <FiUpload /> {file ? file.name : "Upload image"}
                  <input type="file" accept="image/*" hidden onChange={(e) => setFile(e.target.files[0])} />
                </label>
              </div>
              <label className="flex items-center gap-2 text-sm text-primary/70">
                <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} /> Active
              </label>
              <button disabled={submitting} type="submit" className="btn-primary w-full">
                {submitting ? "Saving..." : editing ? "Update Category" : "Create Category"}
              </button>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminCategories;
