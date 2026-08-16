import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  HiOutlineDatabase,
  HiOutlineClipboardList,
  HiOutlineMail,
  HiOutlineTrash,
} from 'react-icons/hi';
import { getContacts, deleteContact } from '../../firebase/firestore';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

export default function AdminContacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchContacts() {
      const { contacts: data } = await getContacts();
      setContacts(data);
      setLoading(false);
    }
    fetchContacts();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Delete this inquiry permanently?')) {
      setLoading(true);
      await deleteContact(id);
      const { contacts: updated } = await getContacts();
      setContacts(updated);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary/20 flex">
      
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-64 bg-secondary border-r border-white/5 p-6 flex flex-col justify-between hidden md:flex">
        <div className="flex flex-col gap-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-gradient-to-tr from-primary to-accent">
              <span className="font-display font-black text-background text-base">A</span>
            </div>
            <span className="font-display font-black text-lg tracking-tight">ACTICOS ADMIN</span>
          </Link>

          <nav className="flex flex-col gap-2">
            <Link to="/admin" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-primary/20 text-primary text-sm font-semibold">
              <HiOutlineClipboardList className="w-5 h-5" />
              <span>Inquiries</span>
            </Link>
            <Link to="/admin/products" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/5 text-white/70 hover:text-white text-sm font-semibold transition-all">
              <HiOutlineDatabase className="w-5 h-5" />
              <span>Manage Products</span>
            </Link>
          </nav>
        </div>
      </aside>

      {/* MAIN CONTENT WORKSPACE */}
      <main className="flex-grow p-6 md:p-12 overflow-y-auto max-h-screen">
        
        {/* HEADER ROW */}
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div className="flex flex-col">
            <h1 className="text-3xl font-display font-black text-white">Contacts Log</h1>
            <p className="text-xs text-white/50 uppercase tracking-widest font-semibold mt-1">
              Browse standalone email database lists
            </p>
          </div>
        </header>

        {/* LOG PANEL */}
        <Card variant="glass" padding={false} className="overflow-hidden">
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <h3 className="font-display font-bold text-base text-white">Verified Customer Contacts</h3>
            <Badge variant="primary" size="xs">Contacts Sync</Badge>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-2xs text-white/40 uppercase tracking-wider">
                  <th className="py-4 px-6">Name / Company</th>
                  <th className="py-4 px-6">Email / Phone</th>
                  <th className="py-4 px-6">Source</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="4" className="text-center py-12 text-sm text-white/50">
                      Syncing customer contacts database...
                    </td>
                  </tr>
                ) : contacts.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center py-12 text-sm text-white/50">
                      No customer contact entries found.
                    </td>
                  </tr>
                ) : (
                  contacts.map((con) => (
                    <tr key={con.id} className="border-b border-white/5 text-sm hover:bg-white/[0.02] transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex flex-col">
                          <span className="font-bold text-white">{con.name}</span>
                          <span className="text-xs text-white/50 mt-0.5">{con.company || 'Private Buyer'}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex flex-col gap-0.5">
                          <a href={`mailto:${con.email}`} className="text-xs text-primary hover:underline">
                            {con.email}
                          </a>
                          <span className="text-[10px] text-white/40">{con.phone || 'No phone recorded'}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <Badge variant="outline" size="xs">RFP Form</Badge>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => handleDelete(con.id)}
                          className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:text-red-300 hover:bg-red-500/20 transition-all"
                        >
                          <HiOutlineTrash className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>

      </main>
    </div>
  );
}
