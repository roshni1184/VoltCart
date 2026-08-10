import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import PageHeader from "../components/PageHeader.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const initialForm = { name: "", email: "", password: "", phone: "", company: "" };

const Register = () => {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await register(form);
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader eyebrow="Join Us" title="Create Your Account" />
      <section className="section-pad">
        <div className="container-x max-w-md">
          <form onSubmit={handleSubmit} className="bg-white border border-primary/10 rounded-2xl p-8 space-y-5">
            <div>
              <label className="label">Full Name</label>
              <input required name="name" className="input" value={form.name} onChange={handleChange} />
            </div>
            <div>
              <label className="label">Email</label>
              <input required type="email" name="email" className="input" value={form.email} onChange={handleChange} />
            </div>
            <div>
              <label className="label">Password</label>
              <input required type="password" minLength={6} name="password" className="input" value={form.password} onChange={handleChange} />
            </div>
            <div>
              <label className="label">Phone</label>
              <input name="phone" className="input" value={form.phone} onChange={handleChange} />
            </div>
            <div>
              <label className="label">Company (optional)</label>
              <input name="company" className="input" value={form.company} onChange={handleChange} />
            </div>
            <button disabled={submitting} type="submit" className="btn-primary w-full">
              {submitting ? "Creating account..." : "Register"}
            </button>
            <p className="text-center text-sm text-primary/60">
              Already have an account? <Link to="/login" className="text-accent font-medium">Login</Link>
            </p>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Register;
