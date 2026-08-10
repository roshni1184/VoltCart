import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { FiX, FiUpload } from "react-icons/fi";
import AdminLayout from "../../components/AdminLayout.jsx";
import { productAPI, categoryAPI } from "../../api/services.js";

const initialForm = {
  name: "",
  description: "",
  shortDescription: "",
  category: "",
  price: "",
  discountPrice: "",
  sku: "",
  stock: "",
  minOrderQty: 1,
  features: "",
  isFeatured: false,
  isActive: true,
};

const ProductForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [categories, setCategories] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [removeIds, setRemoveIds] = useState([]);
  const [newFiles, setNewFiles] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    categoryAPI.getAll({ all: true }).then((res) => setCategories(res.data.data));
  }, []);

  useEffect(() => {
    if (isEdit) {
      productAPI.getOne(id).then((res) => {
        const p = res.data.data;
        setForm({
          name: p.name,
          description: p.description,
          shortDescription: p.shortDescription || "",
          category: p.category?._id || "",
          price: p.price,
          discountPrice: p.discountPrice || "",
          sku: p.sku || "",
          stock: p.stock,
          minOrderQty: p.minOrderQty,
          features: (p.features || []).join(", "),
          isFeatured: p.isFeatured,
          isActive: p.isActive,
        });
        setExistingImages(p.images || []);
      });
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (key === "features") {
          fd.append("features", JSON.stringify(value.split(",").map((f) => f.trim()).filter(Boolean)));
        } else {
          fd.append(key, value);
        }
      });
      newFiles.forEach((file) => fd.append("images", file));
      if (removeIds.length) fd.append("removeImageIds", JSON.stringify(removeIds));

      if (isEdit) {
        await productAPI.update(id, fd);
        toast.success("Product updated");
      } else {
        await productAPI.create(fd);
        toast.success("Product created");
      }
      navigate("/admin/products");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save product");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AdminLayout title={isEdit ? "Edit Product" : "Add Product"}>
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-primary/10 p-6 max-w-3xl space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="label">Product Name *</label>
            <input required name="name" value={form.name} onChange={handleChange} className="input" />
          </div>
          <div>
            <label className="label">Category *</label>
            <select required name="category" value={form.category} onChange={handleChange} className="input">
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Price *</label>
            <input required type="number" min="0" name="price" value={form.price} onChange={handleChange} className="input" />
          </div>
          <div>
            <label className="label">Discount Price</label>
            <input type="number" min="0" name="discountPrice" value={form.discountPrice} onChange={handleChange} className="input" />
          </div>
          <div>
            <label className="label">SKU</label>
            <input name="sku" value={form.sku} onChange={handleChange} className="input" />
          </div>
          <div>
            <label className="label">Stock *</label>
            <input required type="number" min="0" name="stock" value={form.stock} onChange={handleChange} className="input" />
          </div>
          <div>
            <label className="label">Minimum Order Qty</label>
            <input type="number" min="1" name="minOrderQty" value={form.minOrderQty} onChange={handleChange} className="input" />
          </div>
        </div>

        <div>
          <label className="label">Short Description</label>
          <input name="shortDescription" value={form.shortDescription} onChange={handleChange} className="input" />
        </div>
        <div>
          <label className="label">Description *</label>
          <textarea required rows={4} name="description" value={form.description} onChange={handleChange} className="input" />
        </div>
        <div>
          <label className="label">Features (comma-separated)</label>
          <input name="features" value={form.features} onChange={handleChange} className="input" placeholder="100% Cotton, Machine washable, Custom logo" />
        </div>

        <div className="flex gap-6">
          <label className="flex items-center gap-2 text-sm text-primary/70">
            <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} /> Featured
          </label>
          <label className="flex items-center gap-2 text-sm text-primary/70">
            <input type="checkbox" name="isActive" checked={form.isActive} onChange={handleChange} /> Active
          </label>
        </div>

        <div>
          <label className="label">Product Images</label>
          {existingImages.length > 0 && (
            <div className="flex flex-wrap gap-3 mb-3">
              {existingImages.map((img) => (
                <div key={img.public_id} className="relative">
                  <img src={img.url} alt="" className="h-20 w-20 rounded-lg object-cover" />
                  <button
                    type="button"
                    onClick={() => {
                      setRemoveIds([...removeIds, img.public_id]);
                      setExistingImages(existingImages.filter((i) => i.public_id !== img.public_id));
                    }}
                    className="absolute -top-2 -right-2 h-6 w-6 bg-red-500 text-white rounded-full flex items-center justify-center"
                  >
                    <FiX size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}
          <label className="flex items-center justify-center gap-2 border-2 border-dashed border-primary/20 rounded-xl py-6 cursor-pointer hover:border-accent text-primary/60 text-sm">
            <FiUpload /> Upload images (up to 6)
            <input
              type="file"
              multiple
              accept="image/*"
              hidden
              onChange={(e) => setNewFiles(Array.from(e.target.files))}
            />
          </label>
          {newFiles.length > 0 && <p className="text-xs text-primary/50 mt-2">{newFiles.length} new file(s) selected</p>}
        </div>

        <div className="flex gap-3">
          <button disabled={submitting} type="submit" className="btn-primary flex-1">
            {submitting ? "Saving..." : isEdit ? "Update Product" : "Create Product"}
          </button>
          <button type="button" onClick={() => navigate("/admin/products")} className="btn-ghost flex-1">
            Cancel
          </button>
        </div>
      </form>
    </AdminLayout>
  );
};

export default ProductForm;
