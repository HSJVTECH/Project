import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  HiOutlineDatabase,
  HiOutlineClipboardList,
  HiOutlineLogout,
  HiOutlinePlus,
  HiOutlineTrash,
  HiOutlinePencilAlt,
} from 'react-icons/hi';
import { getProducts, addProduct, updateProduct, deleteProduct } from '../../firebase/firestore';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Industrial Chemicals',
    description: '',
    casNumber: '',
    purity: '99%',
  });

  const categories = [
    'Industrial Chemicals',
    'Specialty Chemicals',
    'Cosmetic Ingredients',
    'Pharmaceutical Raw Materials',
    'Agro Chemicals',
    'Food Ingredients',
    'Laboratory Chemicals',
    'Solvents',
  ];

  // Fetch products from Firestore
  useEffect(() => {
    async function fetchProducts() {
      const { products: data } = await getProducts();
      setProducts(data);
      setLoading(false);
    }
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setNewProduct({
      ...newProduct,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { id, error } = await addProduct({
      ...newProduct,
      items: [newProduct.name], // map cas or specification items list
    });

    if (!error) {
      // Reload product items listing
      const { products: updated } = await getProducts();
      setProducts(updated);
      setShowAddForm(false);
      setNewProduct({
        name: '',
        category: 'Industrial Chemicals',
        description: '',
        casNumber: '',
        purity: '99%',
      });
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setLoading(true);
      await deleteProduct(id);
      const { products: updated } = await getProducts();
      setProducts(updated);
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
            <Link to="/admin" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/5 text-white/70 hover:text-white text-sm font-semibold transition-all">
              <HiOutlineClipboardList className="w-5 h-5" />
              <span>Inquiries</span>
            </Link>
            <Link to="/admin/products" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-primary/20 text-primary text-sm font-semibold">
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
            <h1 className="text-3xl font-display font-black text-white">Product Catalog Manager</h1>
            <p className="text-xs text-white/50 uppercase tracking-widest font-semibold mt-1">
              Add, update, or deactivate chemical database entries
            </p>
          </div>
          <div>
            <Button
              variant="primary"
              size="sm"
              icon={<HiOutlinePlus />}
              onClick={() => setShowAddForm(!showAddForm)}
            >
              {showAddForm ? 'Close Editor' : 'Add Chemical'}
            </Button>
          </div>
        </header>

        {/* ADD PRODUCT FORM PANEL */}
        {showAddForm && (
          <div className="mb-8 max-w-2xl">
            <Card variant="glow" padding>
              <h3 className="text-lg font-display font-bold text-white mb-4">Add Chemical Compound Spec</h3>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-2xs text-white/50 uppercase tracking-widest font-bold">Chemical Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={newProduct.name}
                      onChange={handleChange}
                      className="form-input text-sm"
                      placeholder="High-purity Sulphuric Acid"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-2xs text-white/50 uppercase tracking-widest font-bold">CAS Number</label>
                    <input
                      type="text"
                      name="casNumber"
                      value={newProduct.casNumber}
                      onChange={handleChange}
                      className="form-input text-sm"
                      placeholder="7664-93-9"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-2xs text-white/50 uppercase tracking-widest font-bold">Category</label>
                    <select
                      name="category"
                      value={newProduct.category}
                      onChange={handleChange}
                      className="form-input text-sm text-white/80 bg-background"
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-2xs text-white/50 uppercase tracking-widest font-bold">Assay / Purity</label>
                    <input
                      type="text"
                      name="purity"
                      value={newProduct.purity}
                      onChange={handleChange}
                      className="form-input text-sm"
                      placeholder="99.5% Min"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-2xs text-white/50 uppercase tracking-widest font-bold">Description / Application</label>
                  <textarea
                    name="description"
                    required
                    rows={3}
                    value={newProduct.description}
                    onChange={handleChange}
                    className="form-input text-sm resize-none"
                    placeholder="Describe industrial applications, hazard classifications, and handling guidelines..."
                  />
                </div>

                <Button type="submit" variant="primary" size="md" loading={loading}>
                  Save Chemical Spec
                </Button>
              </form>
            </Card>
          </div>
        )}

        {/* PRODUCTS LOG TABLE */}
        <Card variant="glass" padding={false} className="overflow-hidden">
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <h3 className="font-display font-bold text-base text-white">Active Catalog Items</h3>
            <Badge variant="primary" size="xs">Database Connection</Badge>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-2xs text-white/40 uppercase tracking-wider">
                  <th className="py-4 px-6">Compound / CAS</th>
                  <th className="py-4 px-6">Classification</th>
                  <th className="py-4 px-6">Specs / Purity</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading && products.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center py-12 text-sm text-white/50">
                      Syncing with Firestore catalog...
                    </td>
                  </tr>
                ) : products.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center py-12 text-sm text-white/50">
                      No chemical catalog items registered. Click 'Add Chemical' to log spec sheets.
                    </td>
                  </tr>
                ) : (
                  products.map((prod) => (
                    <tr key={prod.id} className="border-b border-white/5 text-sm hover:bg-white/[0.02] transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex flex-col">
                          <span className="font-bold text-white">{prod.name || prod.items?.[0]}</span>
                          <span className="text-xs text-white/50 mt-0.5">CAS: {prod.casNumber || 'N/A'}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <Badge variant="outline" size="xs">{prod.category}</Badge>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-xs font-semibold text-white/80">{prod.purity || 'Standard Grade'}</span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => handleDelete(prod.id)}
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
