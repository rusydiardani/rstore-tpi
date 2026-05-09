import { useState } from 'react';
import { motion } from 'motion/react';
import { RefreshCcw, ArrowRight, ShieldCheck, CreditCard, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export default function TradeInPage() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    deviceType: '',
    condition: '',
    estimatedPrice: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/trade-ins', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deviceType: formData.deviceType,
          condition: formData.condition,
          estimatedPrice: Number(formData.estimatedPrice)
        })
      });
      if (res.ok) {
        setSubmitted(true);
        toast.success('Pengajuan Trade-In Berhasil Sent!');
      }
    } catch (e) {
      toast.error('Gagal mengirim pengajuan.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="pt-32 pb-24 flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
        <div className="w-24 h-24 bg-brand-accent/10 rounded-full flex items-center justify-center mb-8">
           <CheckCircle2 className="w-12 h-12 text-brand-accent" />
        </div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-4">Terima Kasih!</h1>
        <p className="text-zinc-500 max-w-md mx-auto text-lg mb-12">
          Pengajuan Trade-In Anda telah kami terima. Admin kami akan menghubungi Anda via WhatsApp dalam waktu maksimal 1x24 jam untuk estimasi harga final.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button onClick={() => setSubmitted(false)} variant="outline" className="border-zinc-800 rounded-xl h-12 px-8">Ajukan Lagi</Button>
          <Button onClick={() => window.location.href = '/'} className="bg-brand-accent text-brand-black font-bold rounded-xl h-12 px-8">Kembali ke Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          <div className="space-y-12">
             <div className="space-y-6 text-left">
                <Badge className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">Trade-In Feature</Badge>
                <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-tight">
                  Tukar <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Gadget</span> <br /> Lama Anda.
                </h1>
                <p className="text-zinc-400 text-lg leading-relaxed">
                  Bosan dengan gadget lama? Upgrade ke versi terbaru dengan sistem Trade-In di Rstore.tpi. Proses transparan, harga fair, dan unit terjamin.
                </p>
             </div>

             <div className="space-y-6">
                <div className="flex gap-6 items-start">
                   <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center shrink-0">
                      <CreditCard className="w-6 h-6 text-brand-accent" />
                   </div>
                   <div>
                      <h4 className="text-xl font-bold mb-1">Estimasi Harga Fair</h4>
                      <p className="text-zinc-500 text-sm">Kami menghitung harga berdasarkan kondisi fisik, fungsi, dan kelengkapan unit Anda sesuai harga pasar terkini.</p>
                   </div>
                </div>
                <div className="flex gap-6 items-start">
                   <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-6 h-6 text-brand-blue" />
                   </div>
                   <div>
                      <h4 className="text-xl font-bold mb-1">Keamanan Terjamin</h4>
                      <p className="text-zinc-500 text-sm">Semua data di gadget lama Anda akan kami pastikan terhapus permanen sebelum unit berpindah tangan.</p>
                   </div>
                </div>
             </div>
          </div>

          <div className="relative">
             <div className="absolute inset-0 bg-brand-accent/5 blur-[100px] rounded-full pointer-events-none" />
             <Card className="bg-brand-gray border-zinc-800 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative z-10 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/5 rounded-full blur-2xl -mr-16 -mt-16" />
                <form onSubmit={handleSubmit} className="space-y-6">
                   <div className="space-y-4">
                      <h3 className="text-2xl font-bold tracking-tight">Formulir Pengajuan</h3>
                      <p className="text-zinc-500 text-sm">Lengkapi data perangkat yang ingin ditukar.</p>
                   </div>

                   <div className="space-y-6">
                      <div className="space-y-2">
                        <Label>Tipe & Nama Device</Label>
                        <Input 
                          required 
                          placeholder="Contoh: iPhone 12 Pro 128GB" 
                          className="bg-brand-black border-zinc-800 h-14 rounded-xl focus:border-brand-accent transition-all"
                          value={formData.deviceType}
                          onChange={e => setFormData({...formData, deviceType: e.target.value})}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Kondisi & Kelengkapan</Label>
                        <Textarea 
                          required 
                          placeholder="Jelaskan kondisi fisik, fungsi, dan kelengkapan (Box/Charger)..."
                          className="bg-brand-black border-zinc-800 rounded-xl min-h-[120px] focus:border-brand-accent transition-all"
                          value={formData.condition}
                          onChange={e => setFormData({...formData, condition: e.target.value})}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Estimasi Harga Harapan (IDR)</Label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 font-bold">Rp</span>
                          <Input 
                            required 
                            type="number" 
                            placeholder="7000000" 
                            className="bg-brand-black border-zinc-800 h-14 pl-12 rounded-xl focus:border-brand-accent transition-all"
                            value={formData.estimatedPrice}
                            onChange={e => setFormData({...formData, estimatedPrice: e.target.value})}
                          />
                        </div>
                      </div>
                   </div>

                   <Button 
                    type="submit" 
                    disabled={loading}
                    className="w-full h-16 bg-brand-accent hover:bg-brand-accent-hover text-brand-black font-black text-lg gap-2 rounded-2xl shadow-xl shadow-brand-accent/10 mt-4 group"
                   >
                    {loading ? 'Mengirim...' : 'Kirim Penawaran'}
                    <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                   </Button>

                   <div className="flex items-center justify-center gap-4 pt-4">
                      <div className="flex -space-x-3">
                         {[1,2,3].map(i => (
                           <div key={i} className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-brand-gray flex items-center justify-center text-[10px] font-bold">
                              {String.fromCharCode(64 + i)}
                           </div>
                         ))}
                      </div>
                      <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">450+ Users Trade-In</p>
                   </div>
                </form>
             </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
