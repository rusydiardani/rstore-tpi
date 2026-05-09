import { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  LayoutDashboard, 
  Package, 
  MessageSquare, 
  RefreshCcw, 
  Settings, 
  LogOut, 
  Trash2, 
  Edit, 
  Check, 
  X,
  Search,
  ChevronRight,
  TrendingUp,
  CreditCard,
  Target
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Product, DeviceRequest, TradeInRequest } from '@/types';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') { // Simple demo password
      setIsAuthenticated(true);
      toast.success('Login Berhasil');
    } else {
      toast.error('Password salah!');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.05),transparent)] pointer-events-none" />
        <Card className="w-full max-w-md bg-brand-gray border-zinc-800 rounded-[2rem] p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/10 rounded-full blur-3xl -mr-16 -mt-16" />
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-accent rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Settings className="w-8 h-8 text-brand-black" />
              </div>
              <h1 className="text-3xl font-black tracking-tighter">Admin <span className="text-brand-accent">Login</span></h1>
              <p className="text-zinc-500 text-sm mt-2">Gunakan password admin untuk masuk.</p>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="pass">Password</Label>
                <Input 
                  id="pass" 
                  type="password" 
                  className="bg-brand-black border-zinc-800 h-12 rounded-xl focus:border-brand-accent"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full h-12 bg-brand-accent hover:bg-brand-accent-hover text-brand-black font-bold rounded-xl mt-4">
                Login Dashboard
              </Button>
            </form>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 border-r border-zinc-800 p-6 space-y-8 bg-brand-black z-20">
        <div className="space-y-2">
          <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest pl-2">Menu Utama</p>
          <nav className="space-y-1">
            <AdminNavLink to="/admin" icon={<LayoutDashboard />} label="Ringkasan" end />
            <AdminNavLink to="/admin/products" icon={<Package />} label="Stok Produk" />
            <AdminNavLink to="/admin/requests" icon={<MessageSquare />} label="Request User" />
            <AdminNavLink to="/admin/trade-ins" icon={<RefreshCcw />} label="Trade-In" />
          </nav>
        </div>
        
        <div className="pt-8 mt-auto">
          <Button 
            variant="ghost" 
            className="w-full justify-start text-zinc-500 hover:text-rose-500 hover:bg-rose-500/5 rounded-xl gap-3 h-12"
            onClick={() => setIsAuthenticated(false)}
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-6 md:p-12 overflow-y-auto">
        <Routes>
          <Route index element={<AdminSummary />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="requests" element={<AdminRequests />} />
          <Route path="trade-ins" element={<AdminTradeIns />} />
        </Routes>
      </main>
    </div>
  );
}

function AdminNavLink({ to, icon, label, end = false }: any) {
  const location = useLocation();
  const isActive = end ? location.pathname === to : location.pathname.startsWith(to);

  return (
    <Link to={to}>
      <Button 
        variant="ghost" 
        className={cn(
          "w-full justify-start gap-4 h-12 rounded-xl transition-all",
          isActive 
            ? "bg-brand-accent/10 text-brand-accent hover:bg-brand-accent/20" 
            : "text-zinc-500 hover:text-white hover:bg-zinc-800"
        )}
      >
        {icon}
        <span className="font-bold">{label}</span>
      </Button>
    </Link>
  );
}

function AdminSummary() {
  const [stats, setStats] = useState({ products: 0, requests: 0, tradeIns: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      const [p, r, t] = await Promise.all([
        fetch('/api/products').then(r => r.json()),
        fetch('/api/requests').then(r => r.json()),
        fetch('/api/trade-ins').then(r => r.json()),
      ]);
      setStats({ products: p.length, requests: r.length, tradeIns: t.length });
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-12 max-w-6xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-4">
          <Badge className="bg-brand-accent/10 text-brand-accent border-none">Administrator</Badge>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter">Welcome back, <span className="text-brand-accent">Admin!</span></h1>
          <p className="text-zinc-500 text-lg">Berikut ringkasan performa Rstore.tpi hari ini.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={<Package className="text-brand-accent" />} label="Total Stok" value={stats.products.toString()} sub="Update 2j lalu" />
        <StatCard icon={<TrendingUp className="text-blue-500" />} label="Omzet Bulanan" value="Rp 82.5M" sub="+12.4% vs bln lalu" />
        <StatCard icon={<MessageSquare className="text-yellow-500" />} label="Request Baru" value={stats.requests.toString()} sub="Perlu follow up" />
        <StatCard icon={<RefreshCcw className="text-purple-500" />} label="Trade-In" value={stats.tradeIns.toString()} sub="Antrian cek unit" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-8">
        <Card className="bg-brand-gray border-zinc-800 rounded-3xl overflow-hidden">
          <CardHeader className="bg-zinc-800/20 px-8 py-6 border-b border-zinc-800">
            <CardTitle className="text-xl font-bold flex items-center gap-3">
              <CreditCard className="w-5 h-5 text-zinc-500" />
              Penjualan Terakhir
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center justify-between py-4 border-b border-zinc-800 last:border-0">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center">
                    <Package className="w-5 h-5 text-zinc-500" />
                  </div>
                  <div>
                    <p className="font-bold">iPhone 15 Pro Max</p>
                    <p className="text-xs text-zinc-500">2 j yang lalu</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-brand-accent">Rp 19.800.000</p>
                  <Badge variant="outline" className="text-[10px] h-5 border-emerald-500/20 text-emerald-500">SUCCESS</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-brand-gray border-zinc-800 rounded-3xl overflow-hidden">
          <CardHeader className="bg-zinc-800/20 px-8 py-6 border-b border-zinc-800">
            <CardTitle className="text-xl font-bold flex items-center gap-3">
              <Target className="w-5 h-5 text-zinc-500" />
              Progress Target
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 flex flex-col justify-center items-center gap-8 min-h-[300px]">
             <div className="relative w-40 h-40">
                <div className="absolute inset-0 rounded-full border-8 border-zinc-800" />
                <div className="absolute inset-0 rounded-full border-8 border-brand-accent border-t-transparent -rotate-45" />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-black">75%</span>
                  <span className="text-[10px] text-zinc-500 font-bold tracking-widest">MONTHLY</span>
                </div>
             </div>
             <p className="text-zinc-500 text-sm text-center">Kurang Rp 27.5M lagi untuk mencapai target bulan ini. Terus semangat, Admin!</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, sub }: any) {
  return (
    <Card className="bg-brand-gray border-zinc-800 rounded-[2rem] p-8 space-y-4 hover:border-zinc-700 transition-all">
      <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center">
        {icon}
      </div>
      <div>
        <p className="text-zinc-500 text-sm font-medium">{label}</p>
        <h3 className="text-3xl font-black tracking-tighter">{value}</h3>
      </div>
      <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">{sub}</p>
    </Card>
  );
}

function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      setProducts(data);
    } catch (e) { toast.error('Gagal mengambil data'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus produk ini?')) return;
    try {
      await fetch(`/api/products/${id}`, { method: 'DELETE' });
      toast.success('Produk dihapus');
      fetchProducts();
    } catch (e) { toast.error('Gagal menghapus'); }
  };

  return (
    <div className="space-y-8 max-w-6xl">
       <div className="flex items-center justify-between">
          <h2 className="text-3xl font-black tracking-tighter">Manajemen <span className="text-brand-accent">Stok</span></h2>
          <Button onClick={() => setIsAdding(true)} className="bg-brand-accent hover:bg-brand-accent-hover text-brand-black font-bold h-12 rounded-xl px-6 gap-2">
            <Plus className="w-5 h-5" />
            Produk Baru
          </Button>
       </div>

       {isAdding ? (
         <AddProductForm onCancel={() => setIsAdding(false)} onSuccess={() => { setIsAdding(false); fetchProducts(); }} />
       ) : (
         <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <Input placeholder="Filter produk by name..." className="pl-12 bg-zinc-900 border-zinc-800 h-12 rounded-xl" />
            </div>

            <div className="bg-brand-gray border border-zinc-800 rounded-3xl overflow-hidden overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-zinc-800/50 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Produk</th>
                    <th className="px-6 py-4">Kategori</th>
                    <th className="px-6 py-4">Harga</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800">
                  {products.map(p => (
                    <tr key={p.id} className="hover:bg-zinc-800/20 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={p.images[0]} className="w-10 h-10 rounded-lg object-cover" />
                          <div>
                            <p className="font-bold text-sm tracking-tight">{p.name}</p>
                            <p className="text-[10px] text-zinc-500">{p.brand}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant="outline" className="text-[10px] h-5 border-zinc-800 text-zinc-400">{p.category}</Badge>
                      </td>
                      <td className="px-6 py-4 font-bold text-brand-accent text-sm">
                        {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(p.price)}
                      </td>
                      <td className="px-6 py-4">
                        <Badge className={cn(
                          "text-[10px] h-5",
                          p.status === 'Ready' ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
                        )}>
                          {p.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:text-white rounded-lg"><Edit className="w-4 h-4" /></Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-zinc-600 hover:text-rose-500 rounded-lg"
                            onClick={() => handleDelete(p.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
         </div>
       )}
    </div>
  );
}

function AddProductForm({ onCancel, onSuccess }: any) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    price: '',
    category: 'Smartphone',
    condition: '95',
    status: 'Ready',
    images: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1000&auto=format&fit=crop',
    description: '',
    specs: '',
    minus: '',
    guarantee: 'Garansi personal 7 hari',
    batteryHealth: '',
    featured: false
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          condition: Number(formData.condition),
          images: [formData.images],
          batteryHealth: formData.batteryHealth ? Number(formData.batteryHealth) : null
        })
      });
      if (res.ok) {
        toast.success('Produk berhasil ditambahkan!');
        onSuccess();
      }
    } catch (e) {
      toast.error('Gagal menambahkan produk');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="bg-brand-gray border-zinc-800 rounded-[2rem] overflow-hidden">
      <CardHeader className="bg-zinc-800/30 p-8 border-b border-zinc-800">
        <CardTitle className="text-2xl font-black tracking-tighter">Tambah Produk <span className="text-brand-accent">Baru</span></CardTitle>
      </CardHeader>
      <CardContent className="p-8">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="space-y-4">
              <div className="space-y-2">
                <Label>Nama Produk</Label>
                <Input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="bg-brand-black border-zinc-800 h-12 rounded-xl" placeholder="Contoh: iPhone 15 Pro Max 256GB" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Brand</Label>
                  <Input required value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})} className="bg-brand-black border-zinc-800 h-12 rounded-xl" placeholder="Apple" />
                </div>
                <div className="space-y-2">
                  <Label>Harga (IDR)</Label>
                  <Input required type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="bg-brand-black border-zinc-800 h-12 rounded-xl" placeholder="19800000" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Kategori</Label>
                  <Select value={formData.category} onValueChange={(v) => setFormData({...formData, category: v})}>
                    <SelectTrigger className="bg-brand-black border-zinc-800 h-12 rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-brand-gray border-zinc-800 text-white">
                      <SelectItem value="Smartphone">Smartphone</SelectItem>
                      <SelectItem value="Laptop">Laptop</SelectItem>
                      <SelectItem value="Kamera">Kamera</SelectItem>
                      <SelectItem value="Console">Console</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Kondisi (%)</Label>
                  <Input type="number" value={formData.condition} onChange={e => setFormData({...formData, condition: e.target.value})} className="bg-brand-black border-zinc-800 h-12 rounded-xl" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Image URL (Demo placeholder)</Label>
                <Input value={formData.images} onChange={e => setFormData({...formData, images: e.target.value})} className="bg-brand-black border-zinc-800 h-12 rounded-xl" />
              </div>
           </div>

           <div className="space-y-4">
              <div className="space-y-2">
                <Label>Deskripsi Lengkap</Label>
                <Textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="bg-brand-black border-zinc-800 min-h-[120px] rounded-xl" placeholder="Tuliskan keunggulan produk..." />
              </div>
              <div className="space-y-2">
                <Label>Spesifikasi Detail</Label>
                <Textarea value={formData.specs} onChange={e => setFormData({...formData, specs: e.target.value})} className="bg-brand-black border-zinc-800 h-24 rounded-xl" placeholder="Format: RAM 8GB, SSD 512GB..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Battery Health (%)</Label>
                  <Input type="number" value={formData.batteryHealth} onChange={e => setFormData({...formData, batteryHealth: e.target.value})} className="bg-brand-black border-zinc-800 h-12 rounded-xl" placeholder="Misal: 98" />
                </div>
                <div className="space-y-2">
                  <Label>Status Stok</Label>
                  <Select value={formData.status} onValueChange={(v) => setFormData({...formData, status: v})}>
                    <SelectTrigger className="bg-brand-black border-zinc-800 h-12 rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-brand-gray border-zinc-800 text-white">
                      <SelectItem value="Ready">Ready</SelectItem>
                      <SelectItem value="Sold">Sold</SelectItem>
                      <SelectItem value="Booking">Booking</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
           </div>

           <div className="md:col-span-2 flex items-center justify-end gap-4 pt-4 border-t border-zinc-800">
              <Button type="button" variant="outline" onClick={onCancel} className="border-zinc-800 rounded-xl h-12 px-8">Batal</Button>
              <Button type="submit" disabled={loading} className="bg-brand-accent hover:bg-brand-accent-hover text-brand-black font-bold h-12 rounded-xl px-8 min-w-[200px]">
                {loading ? 'Menyimpan...' : 'Simpan Produk'}
              </Button>
           </div>
        </form>
      </CardContent>
    </Card>
  );
}

function AdminRequests() {
  const [requests, setRequests] = useState<DeviceRequest[]>([]);

  useEffect(() => {
    fetch('/api/requests').then(r => r.json()).then(setRequests);
  }, []);

  return (
    <div className="space-y-8 max-w-6xl">
       <h2 className="text-3xl font-black tracking-tighter">Request <span className="text-brand-accent">Gadget</span></h2>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {requests.map(req => (
            <Card key={req.id} className="bg-brand-gray border-zinc-800 rounded-2xl p-6 relative group overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <MessageSquare className="w-20 h-20" />
               </div>
               <div className="space-y-4 relative z-10">
                  <div className="flex items-center justify-between">
                    <Badge className="bg-brand-accent/20 text-brand-accent border-none">{req.createdAt.split('T')[0]}</Badge>
                    <p className="text-xs text-zinc-500 font-mono">REQ-{req.id.slice(-4)}</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{req.deviceName}</h3>
                    <p className="text-zinc-500 text-sm">Target Budget: <span className="text-white font-bold">Rp {req.budget.toLocaleString()}</span></p>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-800">
                    <div>
                      <p className="text-[10px] text-zinc-500 uppercase font-bold">Warna</p>
                      <p className="text-sm">{req.color}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-zinc-500 uppercase font-bold">Min Kondisi</p>
                      <p className="text-sm">{req.conditionMinimal}%</p>
                    </div>
                  </div>
                  <Button className="w-full bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl h-10 mt-2">Hubungi User</Button>
               </div>
            </Card>
          ))}
          {requests.length === 0 && <p className="text-zinc-500 italic py-12">Belum ada request barang masuk.</p>}
       </div>
    </div>
  );
}

function AdminTradeIns() {
  const [tradeIns, setTradeIns] = useState<TradeInRequest[]>([]);

  useEffect(() => {
    fetch('/api/trade-ins').then(r => r.json()).then(setTradeIns);
  }, []);

  return (
    <div className="space-y-8 max-w-6xl">
       <h2 className="text-3xl font-black tracking-tighter">Permintaan <span className="text-brand-accent">Trade-In</span></h2>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tradeIns.map(item => (
            <Card key={item.id} className="bg-brand-gray border-zinc-800 rounded-2xl p-6 relative group">
               <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge className="bg-brand-blue/20 text-brand-blue border-none">{item.createdAt.split('T')[0]}</Badge>
                    <p className="text-xs text-zinc-500 font-mono">TRD-{item.id.slice(-4)}</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{item.deviceType}</h3>
                    <p className="text-zinc-500 text-sm">Estimasi User: <span className="text-white font-bold">Rp {item.estimatedPrice.toLocaleString()}</span></p>
                  </div>
                  <div className="space-y-2">
                     <p className="text-[10px] text-zinc-500 uppercase font-bold">Kondisi</p>
                     <p className="text-sm line-clamp-2 bg-brand-black p-4 rounded-xl border border-zinc-800">{item.condition}</p>
                  </div>
                  <div className="flex gap-4">
                    <Button className="flex-grow bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl h-12 font-bold">Terima & Hubungi</Button>
                    <Button variant="outline" className="border-zinc-800 text-zinc-500 hover:text-rose-500 rounded-xl h-12"><X className="w-5 h-5" /></Button>
                  </div>
               </div>
            </Card>
          ))}
          {tradeIns.length === 0 && <p className="text-zinc-500 italic py-12 text-center md:col-span-2">Belum ada permintaan trade-in masuk.</p>}
       </div>
    </div>
  );
}
