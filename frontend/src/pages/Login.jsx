import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import PageHeader from "../components/PageHeader.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const user = await login(form.email, form.password);
      const redirectTo = location.state?.from?.pathname;
      navigate(redirectTo || (user.role === "admin" ? "/admin" : "/"));
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader eyebrow="Welcome Back" title="Login to Your Account" />
      <section className="section-pad">
        <div className="container-x max-w-md">
          <form onSubmit={handleSubmit} className="bg-white border border-primary/10 rounded-2xl p-8 space-y-5">
            <div>
              <label className="label">Email</label>
              <input required type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div>
              <label className="label">Password</label>
              <input required type="password" className="input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            </div>
            <button disabled={submitting} type="submit" className="btn-primary w-full">
              {submitting ? "Logging in..." : "Login"}
            </button>
            <p className="text-center text-sm text-primary/60">
              Don't have an account? <Link to="/register" className="text-accent font-medium">Register</Link>
            </p>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Login;
