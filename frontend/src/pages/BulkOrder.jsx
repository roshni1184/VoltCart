import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import PageHeader from "../components/PageHeader.jsx";
import { quoteAPI, categoryAPI } from "../api/services.js";

const initialForm = {
  name: "",
  company: "",
  email: "",
  phone: "",
  category: "",
  quantity: "",
  budget: "",
  deadline: "",
  message: "",
};

const BulkOrder = () => {
  const [form, setForm] = useState(initialForm);
  const [categories, setCategories] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    categoryAPI.getAll().then((res) => setCategories(res.data.data)).catch(() => {});
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await quoteAPI.submit(form);
      toast.success("Quote request submitted!");
      setSubmitted(true);
      setForm(initialForm);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit request");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Bulk Orders"
        title="Request a Custom Quote"
        subtitle="Planning a large corporate order? Share your requirements and our team will respond within 24 hours."
      />
      <section className="section-pad">
        <div className="container-x max-w-2xl">
          {submitted ? (
            <div className="text-center bg-primary-50 rounded-2xl p-12">
              <h3 className="text-2xl font-bold text-primary mb-2">Thank you!</h3>
              <p className="text-primary/60">Your quote request has been received. Our team will reach out shortly.</p>
              <button onClick={() => setSubmitted(false)} className="btn-primary mt-6">Submit Another Request</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-primary/10 rounded-2xl p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="label">Full Name *</label>
                  <input required name="name" value={form.name} onChange={handleChange} className="input" />
                </div>
                <div>
                  <label className="label">Company</label>
                  <input name="company" value={form.company} onChange={handleChange} className="input" />
                </div>
                <div>
                  <label className="label">Email *</label>
                  <input required type="email" name="email" value={form.email} onChange={handleChange} className="input" />
                </div>
                <div>
                  <label className="label">Phone *</label>
                  <input required name="phone" value={form.phone} onChange={handleChange} className="input" />
                </div>
                <div>
                  <label className="label">Product Category</label>
                  <select name="category" value={form.category} onChange={handleChange} className="input">
                    <option value="">Select category</option>
                    {categories.map((c) => (
                      <option key={c._id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label">Quantity Required *</label>
                  <input required type="number" min="1" name="quantity" value={form.quantity} onChange={handleChange} className="input" />
                </div>
                <div>
                  <label className="label">Budget (optional)</label>
                  <input name="budget" value={form.budget} onChange={handleChange} placeholder="e.g. ₹50,000 - ₹1,00,000" className="input" />
                </div>
                <div>
                  <label className="label">Needed By</label>
                  <input type="date" name="deadline" value={form.deadline} onChange={handleChange} className="input" />
                </div>
              </div>
              <div>
                <label className="label">Additional Details</label>
                <textarea name="message" value={form.message} onChange={handleChange} rows={4} className="input" placeholder="Tell us more about your requirements..." />
              </div>
              <button disabled={submitting} type="submit" className="btn-primary w-full">
                {submitting ? "Submitting..." : "Submit Quote Request"}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

export default BulkOrder;
