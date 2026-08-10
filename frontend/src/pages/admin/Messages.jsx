import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiTrash2 } from "react-icons/fi";
import AdminLayout from "../../components/AdminLayout.jsx";
import Loader from "../../components/Loader.jsx";
import { contactAPI } from "../../api/services.js";

const statusColor = {
  New: "bg-yellow-100 text-yellow-700",
  Read: "bg-blue-100 text-blue-700",
  Replied: "bg-green-100 text-green-700",
};

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    contactAPI
      .getAll()
      .then((res) => setMessages(res.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleStatusChange = async (id, status) => {
    try {
      await contactAPI.updateStatus(id, { status });
      toast.success("Status updated");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this message?")) return;
    try {
      await contactAPI.remove(id);
      toast.success("Message deleted");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete");
    }
  };

  return (
    <AdminLayout title="Contact Messages">
      {loading ? (
        <Loader full />
      ) : (
        <div className="space-y-4">
          {messages.map((m) => (
            <div key={m._id} className="bg-white rounded-2xl border border-primary/10 p-6">
              <div className="flex flex-wrap justify-between items-start gap-3 mb-3">
                <div>
                  <p className="font-semibold text-primary">{m.name} {m.subject && `· ${m.subject}`}</p>
                  <p className="text-sm text-primary/50">{m.email} {m.phone && `· ${m.phone}`}</p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={m.status}
                    onChange={(e) => handleStatusChange(m._id, e.target.value)}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-full border-none ${statusColor[m.status]}`}
                  >
                    {Object.keys(statusColor).map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <button onClick={() => handleDelete(m._id)} className="text-red-500 hover:text-red-600"><FiTrash2 size={16} /></button>
                </div>
              </div>
              <p className="text-sm text-primary/60 bg-primary-50 rounded-lg p-3">{m.message}</p>
              <p className="text-xs text-primary/40 mt-2">{new Date(m.createdAt).toLocaleString()}</p>
            </div>
          ))}
          {messages.length === 0 && <p className="text-center text-primary/40 py-10">No messages yet</p>}
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminMessages;
