import { useState } from 'react';
import { Target, CheckCircle2, ChevronRight, HelpCircle, PackageSearch, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export default function RequestPage() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    deviceName: '',
    budget: '',
    color: '',
    conditionMinimal: '90',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deviceName: formData.deviceName,
          budget: Number(formData.budget),
          color: formData.color,
          conditionMinimal: formData.conditionMinimal
        })
      });
      if (res.ok) {
        setSubmitted(true);
        toast.success('Permintaan barang terkirim!');
      }
    } catch (e) {
      toast.error('Gagal mengirim permintaan.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="pt-32 pb-24 flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
        <div className="w-24 h-24 bg-brand-accent/10 rounded-full flex items-center justify-center mb-8">
           <PackageSearch className="w-12 h-12 text-brand-accent" />
        </div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-4">Kami Carikan!</h1>
        <p className="text-zinc-500 max-w-md mx-auto text-lg mb-12">
          Permintaan Anda telah masuk ke wishlist prioritas kami. Jika barang yang Anda cari tersedia di jaringan supplier kami, Anda akan menjadi orang pertama yang kami beri tahu.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button onClick={() => setSubmitted(false)} variant="outline" className="border-zinc-800 rounded-xl h-12 px-8">Kirim Request Lain</Button>
          <Button onClick={() => window.location.href = '/'} className="bg-brand-accent text-brand-black font-bold rounded-xl h-12 px-8">Kembali ke Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto flex flex-col items-center">
            <div className="text-center space-y-6 mb-16">
               <Badge className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">Personal Finder Service</Badge>
               <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-tight max-w-2xl">
                 Cari Barang <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Spesifik?</span>
               </h1>
               <p className="text-zinc-400 text-lg leading-relaxed max-w-xl mx-auto">
                 Kami memiliki jaringan luas supplier gadget berkualitas. Sebutkan barang idaman Anda, dan kami akan mencarinya dengan harga terbaik.
               </p>
            </div>

            <div className="w-full max-w-3xl relative">
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-brand-accent/5 blur-[120px] rounded-full pointer-events-none" />
               <Card className="bg-brand-gray border-zinc-800 rounded-[3rem] p-8 md:p-16 shadow-2xl relative z-10">
                  <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-6 md:col-span-2">
                        <h3 className="text-2xl font-bold tracking-tight">Kriteria Gadget</h3>
                        <p className="text-zinc-500 text-sm">Harap berikan detail yang spesifik agar pencarian lebih akurat.</p>
                     </div>

                     <div className="space-y-2 md:col-span-2">
                        <Label>Nama & Tipe Device</Label>
                        <Input 
                          required 
                          placeholder="Contoh: iPad Pro 11 inch Gen 4 M2 Space Gray" 
                          className="bg-brand-black border-zinc-800 h-14 rounded-xl focus:border-brand-accent transition-all"
                          value={formData.deviceName}
                          onChange={e => setFormData({...formData, deviceName: e.target.value})}
                        />
                     </div>

                     <div className="space-y-2">
                        <Label>Estimasi Budget (IDR)</Label>
                        <Input 
                          required 
                          type="number" 
                          placeholder="12000000" 
                          className="bg-brand-black border-zinc-800 h-14 rounded-xl focus:border-brand-accent transition-all"
                          value={formData.budget}
                          onChange={e => setFormData({...formData, budget: e.target.value})}
                        />
                     </div>

                     <div className="space-y-2">
                        <Label>Warna Favorit</Label>
                        <Input 
                          placeholder="Contoh: Starlight / Silver" 
                          className="bg-brand-black border-zinc-800 h-14 rounded-xl focus:border-brand-accent transition-all"
                          value={formData.color}
                          onChange={e => setFormData({...formData, color: e.target.value})}
                        />
                     </div>

                     <div className="space-y-2 md:col-span-2">
                        <Label>Minimal Kondisi (%) — Saat ini: {formData.conditionMinimal}%</Label>
                        <input 
                          type="range" 
                          min="70" 
                          max="100" 
                          step="1"
                          className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-brand-accent"
                          value={formData.conditionMinimal}
                          onChange={e => setFormData({...formData, conditionMinimal: e.target.value})}
                        />
                        <div className="flex justify-between text-[10px] text-zinc-600 font-bold">
                           <span>MANTAN PERANG (70%)</span>
                           <span>LIKE NEW (100%)</span>
                        </div>
                     </div>

                     <div className="md:col-span-2 pt-8">
                        <Button 
                          type="submit" 
                          disabled={loading}
                          className="w-full h-16 bg-brand-accent hover:bg-brand-accent-hover text-brand-black font-black text-lg gap-2 rounded-2xl shadow-xl shadow-brand-accent/10 group"
                        >
                          {loading ? 'Mengajukan...' : 'Kirim Permintaan'}
                          < ChevronRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                        </Button>
                     </div>
                  </form>
               </Card>

               <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 px-4">
                  <div className="text-center space-y-3">
                     <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center mx-auto">
                        <Target className="w-5 h-5 text-brand-accent" />
                     </div>
                     <h5 className="font-bold">Targeted Search</h5>
                     <p className="text-xs text-zinc-500">Kami menghubungi spesifik supplier yang memiliki stok yang Anda cari.</p>
                  </div>
                  <div className="text-center space-y-3">
                     <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center mx-auto">
                        <ShieldCheck className="w-5 h-5 text-brand-blue" />
                     </div>
                     <h5 className="font-bold">Verified Quality</h5>
                     <p className="text-xs text-zinc-500">Barang tetap akan kami cek kondisinya sebelum sampai ke tangan Anda.</p>
                  </div>
                  <div className="text-center space-y-3">
                     <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center mx-auto">
                        <HelpCircle className="w-5 h-5 text-yellow-500" />
                     </div>
                     <h5 className="font-bold">No Obligation</h5>
                     <p className="text-xs text-zinc-500">Tidak ada kewajiban membeli jika barang yang ditemukan tidak sesuai ekspektasi.</p>
                  </div>
               </div>
            </div>
        </div>
      </div>
    </div>
  );
}
