import { useState, useEffect } from 'react';

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ brand: '', type: '', stock: 0, price: 0, description: '' });
  const [search, setSearch] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const fetchProducts = () => {
    fetch(`${import.meta.env.VITE_API_URL}/products`)
      .then(res => res.json())
      .then(data => setProducts(data));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch(`${import.meta.env.VITE_API_URL}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
      .then(() => {
        setForm({ brand: '', type: '', stock: 0, price: 0, description: '' });
        setShowCreate(false);
        fetchProducts();
      });
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setForm({ brand: product.brand, type: product.type, stock: product.stock, price: product.price, description: product.description });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    fetch(`${import.meta.env.VITE_API_URL}/products/${editingProduct.ID}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
      .then(() => {
        setEditingProduct(null);
        setForm({ brand: '', type: '', stock: 0, price: 0, description: '' });
        fetchProducts();
      });
  };

  const handleDelete = (id) => {
    fetch(`${import.meta.env.VITE_API_URL}/products/${id}`, { method: 'DELETE' })
      .then(() => fetchProducts());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex">
      <div className="flex-1">
        <main className="p-8">
        {editingProduct ? (
          <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-2xl max-w-lg mx-auto border-2 border-gray-200 backdrop-blur-sm">
            <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-center">Edit Product</h2>
            <form onSubmit={handleUpdate} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Merek Produk</label>
                <input
                  type="text"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  className="block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 sm:text-sm/6"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Jenis Produk</label>
                <input
                  type="text"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 sm:text-sm/6"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Jumlah Stok</label>
                <input
                  type="number"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: parseInt(e.target.value) })}
                  className="block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 sm:text-sm/6"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Harga</label>
                <input
                  type="number"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: parseFloat(e.target.value) })}
                  className="block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 sm:text-sm/6"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Keterangan</label>
                <input
                  type="text"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 sm:text-sm/6"
                />
              </div>
              <div className="flex space-x-3 pt-2">
                <button type="submit" className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-3 px-6 rounded-lg transition duration-300 shadow-md hover:shadow-lg font-semibold">Update</button>
                <button type="button" onClick={() => { setEditingProduct(null); setForm({ brand: '', type: '', stock: 0, price: 0, description: '' }); }} className="flex-1 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white py-3 px-6 rounded-lg transition duration-300 shadow-md hover:shadow-lg font-semibold">Cancel</button>
              </div>
            </form>
          </div>
        ) : showCreate ? (
          <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-2xl max-w-lg mx-auto border-2 border-gray-200 backdrop-blur-sm">
            <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent text-center">Create New Product</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Merek Produk</label>
                <input
                  type="text"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  className="block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 sm:text-sm/6"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Jenis Produk</label>
                <input
                  type="text"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 sm:text-sm/6"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Jumlah Stok</label>
                <input
                  type="number"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: parseInt(e.target.value) })}
                  className="block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 sm:text-sm/6"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Harga</label>
                <input
                  type="number"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: parseFloat(e.target.value) })}
                  className="block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 sm:text-sm/6"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Keterangan</label>
                <input
                  type="text"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 sm:text-sm/6"
                />
              </div>
              <div className="flex space-x-3 pt-2">
                <button type="submit" className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-3 px-6 rounded-lg transition duration-300 shadow-md hover:shadow-lg font-semibold">Create</button>
                <button type="button" onClick={() => setShowCreate(false)} className="flex-1 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white py-3 px-6 rounded-lg transition duration-300 shadow-md hover:shadow-lg font-semibold">Cancel</button>
              </div>
            </form>
          </div>
        ) : (
          <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-2xl border-2 border-gray-200 backdrop-blur-sm">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8">
              <button onClick={() => setShowCreate(true)} className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl font-bold mb-4 md:mb-0 transform hover:scale-105">Add Product</button>
              <div className="flex w-full md:w-auto shadow-xl rounded-xl overflow-hidden border-2 border-gray-200 hover:border-blue-300 transition duration-300">
                <input
                  type="text"
                  placeholder="Search by brand"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="flex-1 md:w-64 px-3 py-2 border-0 focus:outline-none bg-white text-base text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500/20 sm:text-sm/6"
                />
                <button type="button" className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-6 py-3 transition-all duration-300 font-bold transform hover:scale-110">Search</button>
              </div>
            </div>
            <div className="overflow-x-auto rounded-xl shadow-xl bg-white">
              <table className="min-w-full table-auto border-collapse">
                <thead>
                  <tr className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-lg">
                    <th className="px-6 py-5 text-left font-bold text-lg">ID Produk</th>
                    <th className="px-6 py-5 text-left font-bold text-lg">Merek Produk</th>
                    <th className="px-6 py-5 text-left font-bold text-lg">Jenis Produk</th>
                    <th className="px-6 py-5 text-left font-bold text-lg">Jumlah Stok</th>
                    <th className="px-6 py-5 text-left font-bold text-lg">Harga</th>
                    <th className="px-6 py-5 text-left font-bold text-lg">Keterangan</th>
                    <th className="px-6 py-5 text-left font-bold text-lg">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {products.filter(p => p.brand.toLowerCase().includes(search.toLowerCase())).map((p, index) => (
                    <tr key={p.ID} className={`hover:bg-gradient-to-r hover:from-gray-50 hover:to-blue-50 transition-all duration-300 transform hover:scale-[1.01] ${index % 2 === 0 ? 'bg-gradient-to-r from-white to-gray-50' : 'bg-white'}`}>
                      <td className="border-t border-gray-200 px-6 py-4 font-medium text-gray-800">{p.ID}</td>
                      <td className="border-t border-gray-200 px-6 py-4 font-semibold text-blue-700">{p.brand}</td>
                      <td className="border-t border-gray-200 px-6 py-4 text-gray-700">{p.type}</td>
                      <td className="border-t border-gray-200 px-6 py-4 font-medium text-purple-600">{p.stock}</td>
                      <td className="border-t border-gray-200 px-6 py-4 font-bold text-green-600 text-lg">Rp {p.price.toLocaleString()}</td>
                      <td className="border-t border-gray-200 px-6 py-4 text-gray-600">{p.description}</td>
                      <td className="border-t border-gray-200 px-6 py-4">
                        <div className="flex space-x-3">
                          <button onClick={() => handleEdit(p)} className="bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white py-2 px-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl font-semibold text-sm transform hover:scale-110">Edit</button>
                          <button onClick={() => handleDelete(p.ID)} className="bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white py-2 px-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl font-semibold text-sm transform hover:scale-110">Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        </main>
      </div>
    </div>
  );
}

export default App;
