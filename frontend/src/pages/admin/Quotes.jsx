import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiTrash2 } from "react-icons/fi";
import AdminLayout from "../../components/AdminLayout.jsx";
import Loader from "../../components/Loader.jsx";
import { quoteAPI } from "../../api/services.js";

const statusColor = {
  New: "bg-yellow-100 text-yellow-700",
  Contacted: "bg-blue-100 text-blue-700",
  Quoted: "bg-purple-100 text-purple-700",
  Closed: "bg-green-100 text-green-700",
};

const AdminQuotes = () => {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    quoteAPI
      .getAll()
      .then((res) => setQuotes(res.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleStatusChange = async (id, status) => {
    try {
      await quoteAPI.updateStatus(id, { status });
      toast.success("Status updated");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this quote request?")) return;
    try {
      await quoteAPI.remove(id);
      toast.success("Quote request deleted");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete");
    }
  };

  return (
    <AdminLayout title="Quote Requests">
      {loading ? (
        <Loader full />
      ) : (
        <div className="space-y-4">
          {quotes.map((q) => (
            <div key={q._id} className="bg-white rounded-2xl border border-primary/10 p-6">
              <div className="flex flex-wrap justify-between items-start gap-3 mb-3">
                <div>
                  <p className="font-semibold text-primary">{q.name} {q.company && `· ${q.company}`}</p>
                  <p className="text-sm text-primary/50">{q.email} · {q.phone}</p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={q.status}
                    onChange={(e) => handleStatusChange(q._id, e.target.value)}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-full border-none ${statusColor[q.status]}`}
                  >
                    {Object.keys(statusColor).map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <button onClick={() => handleDelete(q._id)} className="text-red-500 hover:text-red-600"><FiTrash2 size={16} /></button>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm text-primary/70 mb-3">
                <p><span className="text-primary/40">Category:</span> {q.category || "—"}</p>
                <p><span className="text-primary/40">Quantity:</span> {q.quantity}</p>
                <p><span className="text-primary/40">Budget:</span> {q.budget || "—"}</p>
                <p><span className="text-primary/40">Deadline:</span> {q.deadline ? new Date(q.deadline).toLocaleDateString() : "—"}</p>
              </div>
              {q.message && <p className="text-sm text-primary/60 bg-primary-50 rounded-lg p-3">{q.message}</p>}
            </div>
          ))}
          {quotes.length === 0 && <p className="text-center text-primary/40 py-10">No quote requests yet</p>}
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminQuotes;
