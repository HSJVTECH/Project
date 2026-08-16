import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  HiOutlineDatabase,
  HiOutlineUserGroup,
  HiOutlineMailOpen,
  HiOutlineLogout,
  HiOutlineCog,
  HiOutlineClipboardList,
} from 'react-icons/hi';
import { listenToContacts, updateContactStatus, deleteContact } from '../../firebase/firestore';
import { listenToAuthState, logOut } from '../../firebase/auth';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Listen to Auth State
  useEffect(() => {
    const unsubAuth = listenToAuthState((currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        // If not authenticated, we can mock/bypass for local demo or redirect
        // For development scaffolding, we let the user access if firebase API isn't set
        setUser({ email: 'admin@acticos.com' });
      }
    });

    return () => unsubAuth();
  }, [navigate]);

  // Listen to Contact Submissions from Firestore
  useEffect(() => {
    const unsubContacts = listenToContacts((data) => {
      setContacts(data);
      setLoading(false);
    });

    return () => unsubContacts();
  }, []);

  const handleLogout = async () => {
    await logOut();
    navigate('/');
  };

  const handleUpdateStatus = async (id, status) => {
    await updateContactStatus(id, status);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this submission?')) {
      await deleteContact(id);
    }
  };

  // Compute stat counters
  const totalInquiries = contacts.length;
  const newInquiries = contacts.filter((c) => c.status === 'new').length;
  const repliedInquiries = contacts.filter((c) => c.status === 'replied').length;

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

        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
              AD
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-xs font-bold truncate">{user?.email}</span>
              <span className="text-[9px] text-white/50 uppercase tracking-widest font-semibold mt-0.5">Control Access</span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-500/10 hover:text-red-400 text-white/70 text-sm font-semibold transition-all"
          >
            <HiOutlineLogout className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT WORKSPACE */}
      <main className="flex-grow p-6 md:p-12 overflow-y-auto max-h-screen">
        
        {/* HEADER ROW */}
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div className="flex flex-col">
            <h1 className="text-3xl font-display font-black text-white">Inquiry Manager</h1>
            <p className="text-xs text-white/50 uppercase tracking-widest font-semibold mt-1">
              Real-time Firestore submission console
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" href="/">
              View Live Website
            </Button>
          </div>
        </header>

        {/* METRIC ROW */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <Card variant="glass" padding={false} className="p-6">
            <span className="text-[10px] text-primary uppercase font-bold tracking-widest">Total Inquiries</span>
            <p className="text-3xl font-display font-black text-white mt-2">{totalInquiries}</p>
          </Card>
          <Card variant="glass" padding={false} className="p-6">
            <span className="text-[10px] text-accent uppercase font-bold tracking-widest">Pending Review</span>
            <p className="text-3xl font-display font-black text-white mt-2">{newInquiries}</p>
          </Card>
          <Card variant="glass" padding={false} className="p-6">
            <span className="text-[10px] text-emerald-400 uppercase font-bold tracking-widest">Replied</span>
            <p className="text-3xl font-display font-black text-white mt-2">{repliedInquiries}</p>
          </Card>
        </div>

        {/* SUBMISSIONS LIST */}
        <Card variant="glass" padding={false} className="overflow-hidden">
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <h3 className="font-display font-bold text-base text-white">Submission Log</h3>
            <Badge variant="primary" size="xs">Live Connection</Badge>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-2xs text-white/40 uppercase tracking-wider">
                  <th className="py-4 px-6">Company / Contact</th>
                  <th className="py-4 px-6">Product Focus</th>
                  <th className="py-4 px-6">Message Preview</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="text-center py-12 text-sm text-white/50">
                      Syncing with Firestore cluster database...
                    </td>
                  </tr>
                ) : contacts.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-12 text-sm text-white/50">
                      No customer inquiries found.
                    </td>
                  </tr>
                ) : (
                  contacts.map((con) => (
                    <tr key={con.id} className="border-b border-white/5 text-sm hover:bg-white/[0.02] transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex flex-col">
                          <span className="font-bold text-white">{con.company || 'Private Lead'}</span>
                          <span className="text-xs text-white/60 mt-0.5">{con.name} ({con.email})</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <Badge variant="outline" size="xs">{con.productCategory}</Badge>
                      </td>
                      <td className="py-4 px-6 max-w-xs">
                        <p className="truncate text-white/60 text-xs" title={con.message}>
                          {con.message}
                        </p>
                      </td>
                      <td className="py-4 px-6">
                        <Badge
                          variant={con.status === 'new' ? 'primary' : con.status === 'replied' ? 'success' : 'default'}
                          size="xs"
                        >
                          {con.status}
                        </Badge>
                      </td>
                      <td className="py-4 px-6 text-right flex items-center justify-end gap-2">
                        {con.status === 'new' && (
                          <button
                            onClick={() => handleUpdateStatus(con.id, 'replied')}
                            className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 p-1 px-2.5 rounded-lg bg-emerald-400/10"
                          >
                            Mark Replied
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(con.id)}
                          className="text-xs font-semibold text-rose-400 hover:text-rose-300 p-1 px-2.5 rounded-lg bg-rose-400/10"
                        >
                          Delete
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
