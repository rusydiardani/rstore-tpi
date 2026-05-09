import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Star, 
  TrendingUp, 
  ChevronRight,
  Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Product, Testimonial } from '@/types';
import ProductCard from '@/components/ProductCard';

export default function LandingPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, testRes] = await Promise.all([
          fetch('/api/products'),
          fetch('/api/testimonials')
        ]);
        const prodData = await prodRes.json();
        const testData = await testRes.json();
        setProducts(prodData.filter((p: Product) => p.featured).slice(0, 4));
        setTestimonials(testData);
      } catch (error) {
        console.error('Failed to fetch data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-32 pb-20 px-4 text-center">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-[120px] animate-pulse" />
        </div>

        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-bold uppercase tracking-widest mb-8">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
              Premium Stock Available
            </div>
            
            <h1 className="text-4xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6 max-w-5xl leading-tight">
              Trusted Second <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Electronic Store</span>
            </h1>
            
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl font-light leading-relaxed mb-10">
              Laptop, Smartphone, Kamera, dan Gadget Bekas Berkualitas dengan Kondisi Terbaik. 
              Setiap unit telah melalui inspeksi ketat 32 poin.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-20">
              <Link to="/products">
                <Button className="px-10 py-7 bg-white text-black rounded-full font-bold hover:bg-gray-200 transition-colors text-lg">
                  Lihat Katalog
                </Button>
              </Link>
              <Link to="/request">
                <Button variant="outline" className="px-10 py-7 border border-white/20 bg-white/5 rounded-full font-bold hover:bg-white/10 transition-colors text-white text-lg">
                  Request Device
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 pt-12 border-t border-white/5 max-w-4xl mx-auto"
          >
            <div className="text-center group">
              <h3 className="text-3xl font-bold text-white group-hover:text-emerald-500 transition-colors">1.2k+</h3>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Transactions</p>
            </div>
            <div className="text-center group md:border-l md:border-white/10 md:pl-12">
              <h3 className="text-3xl font-bold text-white group-hover:text-emerald-500 transition-colors">4.9/5</h3>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Customer Rating</p>
            </div>
            <div className="text-center group md:border-l md:border-white/10 md:pl-12">
              <h3 className="text-3xl font-bold text-white group-hover:text-emerald-500 transition-colors">100%</h3>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Originality</p>
            </div>
            <div className="text-center group md:border-l md:border-white/10 md:pl-12">
              <h3 className="text-3xl font-bold text-white group-hover:text-emerald-500 transition-colors">24/7</h3>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Support</p>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Brands Marquee */}
      <div className="py-12 border-y border-zinc-800/50 bg-brand-black overflow-hidden relative">
        <div className="flex animate-marquee whitespace-nowrap gap-24 items-center">
          {['APPLE', 'SAMSUNG', 'SONY', 'ASUS ROG', 'CANON', 'FUJIFILM', 'XIAOMI', 'RAZER', 'DELL', 'LENOVO'].map((brand) => (
            <span key={brand} className="text-2xl font-black tracking-tighter text-zinc-800 hover:text-brand-accent transition-colors cursor-default">{brand}</span>
          ))}
          {/* Duplicate for seamless loop */}
          {['APPLE', 'SAMSUNG', 'SONY', 'ASUS ROG', 'CANON', 'FUJIFILM', 'XIAOMI', 'RAZER', 'DELL', 'LENOVO'].map((brand) => (
            <span key={brand + '-2'} className="text-2xl font-black tracking-tighter text-zinc-800 hover:text-brand-accent transition-colors cursor-default">{brand}</span>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <section className="py-24 bg-brand-dark/50">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div className="space-y-4">
              <Badge className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">Explore</Badge>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Koleksi <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Terbaru</span></h2>
            </div>
            <Link to="/products" className="hidden md:flex items-center text-brand-accent font-bold group">
              Lihat Semua <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {loading ? (
              Array(4).fill(0).map((_, i) => (
                <div key={i} className="h-[400px] bg-brand-gray rounded-3xl animate-pulse" />
              ))
            ) : (
              products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-brand-gray/50 border-zinc-800 rounded-[2.5rem] p-8 hover:bg-brand-gray transition-colors">
              <div className="w-16 h-16 bg-brand-accent/10 rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck className="w-8 h-8 text-brand-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Unit Terkurasi</h3>
              <p className="text-zinc-400 leading-relaxed">Setiap gadget melewati 30+ titik pengecekan teknis oleh tim profesional kami sebelum dipasarkan.</p>
            </Card>
            <Card className="bg-brand-gray/50 border-zinc-800 rounded-[2.5rem] p-8 hover:bg-brand-gray transition-colors">
              <div className="w-16 h-16 bg-brand-blue/10 rounded-2xl flex items-center justify-center mb-6">
                <Truck className="w-8 h-8 text-brand-blue" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Pengiriman Seluruh RI</h3>
              <p className="text-zinc-400 leading-relaxed">Packing kayu tebal dan bubble wrap berlapis untuk memastikan barang sampai ke tangan Anda dengan selamat.</p>
            </Card>
            <Card className="bg-brand-gray/50 border-zinc-800 rounded-[2.5rem] p-8 hover:bg-brand-gray transition-colors">
              <div className="w-16 h-16 bg-yellow-500/10 rounded-2xl flex items-center justify-center mb-6">
                <RotateCcw className="w-8 h-8 text-yellow-500" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Garansi Personal</h3>
              <p className="text-zinc-400 leading-relaxed">Kami memberikan jaminan uang kembali atau tukar unit jika barang tidak sesuai deskripsi dalam 7 hari.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-brand-black">
        <div className="container mx-auto px-4 text-center mb-16">
          <Badge className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 mb-4">Testimonials</Badge>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Apa Kata <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Mereka?</span></h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 container mx-auto px-4">
          {testimonials.map((test) => (
            <div key={test.id} className="glass-morphism p-8 rounded-[2rem] space-y-6">
              <div className="flex gap-1 text-yellow-500">
                {Array(test.rating).fill(0).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-zinc-300 italic">"{test.text}"</p>
              <div className="pt-4 border-t border-zinc-800">
                <p className="font-bold text-white">{test.name}</p>
                <p className="text-zinc-500 text-xs">{test.date}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Trade In */}
      <section className="py-24 container mx-auto px-4">
        <div className="relative overflow-hidden rounded-[3rem] bg-emerald-500/5 p-12 md:p-24 text-center border border-white/5">
          <div className="relative z-10 space-y-8 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter">Punya Gadget Lama Tak Terpakai?</h2>
            <p className="text-zinc-400 text-lg font-light leading-relaxed">Tukarkan dengan gadget impian Anda di Rstore.tpi. Proses cepat, harga fair, dan bisa tambah biaya jika diperlukan!</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/trade-in">
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-10 py-7 rounded-2xl shadow-lg shadow-emerald-500/20">
                  Ajukan Trade-In
                </Button>
              </Link>
              <Link to="/request">
                <Button size="lg" variant="outline" className="border-white/10 bg-white/5 text-white font-bold px-10 py-7 rounded-2xl hover:bg-white/10">
                  Request Barang
                </Button>
              </Link>
            </div>
          </div>
          {/* Background Decorative */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[100px] -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[100px] -ml-32 -mb-32" />
        </div>
      </section>
    </div>
  );
}
