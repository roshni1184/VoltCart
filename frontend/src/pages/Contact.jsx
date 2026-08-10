import { useState } from "react";
import toast from "react-hot-toast";
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import PageHeader from "../components/PageHeader.jsx";
import { contactAPI } from "../api/services.js";

const initialForm = { name: "", email: "", phone: "", subject: "", message: "" };

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await contactAPI.submit(form);
      toast.success("Message sent! We'll get back to you soon.");
      setForm(initialForm);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send message");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader eyebrow="Get in Touch" title="Contact Us" subtitle="Have a question? We'd love to hear from you." />
      <section className="section-pad">
        <div className="container-x grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl bg-primary-50 text-accent flex items-center justify-center flex-shrink-0"><FiMapPin /></div>
              <div>
                <h4 className="font-semibold text-primary">Our Office</h4>
                <p className="text-sm text-primary/60">Delhi, India</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl bg-primary-50 text-accent flex items-center justify-center flex-shrink-0"><FiPhone /></div>
              <div>
                <h4 className="font-semibold text-primary">Call Us</h4>
                <p className="text-sm text-primary/60">+91 9508001184</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl bg-primary-50 text-accent flex items-center justify-center flex-shrink-0"><FiMail /></div>
              <div>
                <h4 className="font-semibold text-primary">Email Us</h4>
                <p className="text-sm text-primary/60">hello@VoltCart.com</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-3 bg-white border border-primary/10 rounded-2xl p-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="label">Name *</label>
                <input required name="name" value={form.name} onChange={handleChange} className="input" />
              </div>
              <div>
                <label className="label">Email *</label>
                <input required type="email" name="email" value={form.email} onChange={handleChange} className="input" />
              </div>
              <div>
                <label className="label">Phone</label>
                <input name="phone" value={form.phone} onChange={handleChange} className="input" />
              </div>
              <div>
                <label className="label">Subject</label>
                <input name="subject" value={form.subject} onChange={handleChange} className="input" />
              </div>
            </div>
            <div>
              <label className="label">Message *</label>
              <textarea required name="message" value={form.message} onChange={handleChange} rows={5} className="input" />
            </div>
            <button disabled={submitting} type="submit" className="btn-primary w-full">
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;
