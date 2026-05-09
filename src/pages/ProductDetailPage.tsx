import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  MessageCircle, 
  Info, 
  ShieldCheck, 
  Truck, 
  Zap, 
  Star,
  CheckCircle2,
  Package,
  Calendar,
  Battery,
  Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Product } from '@/types';
import { cn } from '@/lib/utils';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        const found = data.find((p: Product) => p.id === id);
        setProduct(found || null);
      } catch (error) {
        console.error('Error fetching product', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <ProductDetailSkeleton />;
  if (!product) return <ProductNotFound />;

  const formatPrice = (p: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(p);
  };

  const waMessage = `Halo admin Rstore.tpi, saya tertarik dengan produk ${product.name}. Apakah masih ready?`;
  const waUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(waMessage)}`;

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        <Link to="/products" className="inline-flex items-center text-zinc-500 hover:text-white mb-8 group transition-colors">
          <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform" />
          Kembali ke Katalog
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Gallery */}
          <div className="space-y-6">
            <motion.div 
              layoutId={`img-${product.id}`}
              className="relative aspect-square rounded-[2.5rem] overflow-hidden bg-brand-gray/50 border border-zinc-800"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  src={product.images[activeImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <Badge className="absolute top-6 left-6 bg-brand-accent text-brand-black font-bold h-7 px-3">
                {product.status}
              </Badge>
            </motion.div>
            
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={cn(
                      "aspect-square rounded-2xl overflow-hidden border-2 transition-all",
                      activeImage === idx ? "border-brand-accent scale-95" : "border-zinc-800 hover:border-zinc-700"
                    )}
                  >
                    <img src={img} alt={`${product.name} ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="space-y-8 flex flex-col">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="text-zinc-500 border-zinc-800">{product.category}</Badge>
                <div className="flex items-center gap-1.5 text-yellow-500 text-sm font-bold">
                  <Star className="w-4 h-4 fill-current" />
                  <span>Kondisi {product.condition}%</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tighter leading-tight">{product.name}</h1>
              <p className="text-4xl font-black text-brand-accent tracking-tighter">{formatPrice(product.price)}</p>
            </div>

            <div className="flex flex-wrap gap-4 py-8 border-y border-zinc-800/50">
              {product.batteryHealth && (
                <div className="flex items-center gap-3 px-6 py-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl">
                  <Battery className="w-6 h-6 text-emerald-500" />
                  <div>
                    <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Batt Health</p>
                    <p className="text-emerald-500 font-bold">{product.batteryHealth}%</p>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-3 px-6 py-4 bg-brand-blue/5 border border-brand-blue/10 rounded-2xl">
                <ShieldCheck className="w-6 h-6 text-brand-blue" />
                <div>
                  <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Garansi</p>
                  <p className="text-brand-blue font-bold">Terjamin</p>
                </div>
              </div>
              <div className="flex items-center gap-3 px-6 py-4 bg-yellow-500/5 border border-yellow-500/10 rounded-2xl">
                <Award className="w-6 h-6 text-yellow-500" />
                <div>
                  <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Status</p>
                  <p className="text-yellow-500 font-bold">{product.status}</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold mb-4">Kenapa barang ini layak dibeli?</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Unit Grade A standard internasional",
                  "Semua fungsi (FaceID/TrueTone) normal",
                  "Siap kirim ke seluruh Indonesia",
                  "Garansi toko anti-ribet"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-zinc-400 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-brand-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto pt-8">
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={waUrl} className="flex-grow">
                  <Button className="w-full h-16 bg-brand-accent hover:bg-brand-accent-hover text-brand-black font-black text-lg gap-3 rounded-2xl shadow-xl shadow-brand-accent/10">
                    <MessageCircle className="w-6 h-6 fill-current" />
                    Beli via WhatsApp
                  </Button>
                </a>
              </div>
              <p className="text-center text-zinc-600 text-xs mt-4 italic">
                *Klik tombol diatas untuk langsung terhubung dengan Admin
              </p>
            </div>
          </div>
        </div>

        {/* Info Tabs */}
        <div className="mt-24 max-w-4xl">
          <Tabs defaultValue="desc" className="w-full">
            <TabsList className="bg-brand-gray border border-zinc-800 p-1 rounded-2xl w-full justify-start overflow-x-auto no-scrollbar">
              <TabsTrigger value="desc" className="rounded-xl px-8 data-[state=active]:bg-zinc-800 data-[state=active]:text-white transition-all">Deskripsi</TabsTrigger>
              <TabsTrigger value="specs" className="rounded-xl px-8 data-[state=active]:bg-zinc-800 data-[state=active]:text-white transition-all">Spesifikasi</TabsTrigger>
              <TabsTrigger value="condition" className="rounded-xl px-8 data-[state=active]:bg-zinc-800 data-[state=active]:text-white transition-all">Kondisi & Minus</TabsTrigger>
              <TabsTrigger value="guar" className="rounded-xl px-8 data-[state=active]:bg-zinc-800 data-[state=active]:text-white transition-all">Garansi</TabsTrigger>
            </TabsList>
            
            <div className="mt-8 glass-morphism p-8 rounded-[2.5rem] border border-zinc-800/50 min-h-[300px]">
              <TabsContent value="desc" className="space-y-6 mt-0">
                <p className="text-zinc-300 leading-relaxed text-lg">{product.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                  <div className="space-y-4">
                    <h4 className="font-bold flex items-center gap-2">
                       <Package className="w-5 h-5 text-brand-accent" />
                       Kelengkapan
                    </h4>
                    <ul className="text-zinc-400 space-y-2 text-sm">
                      <li>• Unit {product.name}</li>
                      <li>• Box (Original/Oem)</li>
                      <li>• Charger & Kabel data</li>
                      <li>• Manual book</li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-bold flex items-center gap-2">
                       <Zap className="w-5 h-5 text-brand-blue" />
                       Performa
                    </h4>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      Unit telah melalui stress-test performa selama 48 jam nonstop untuk memastikan kestabilan hardware.
                    </p>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="specs" className="mt-0">
                <div className="prose prose-invert max-w-none">
                  <pre className="bg-brand-black p-6 rounded-2xl text-zinc-300 font-mono text-sm border border-zinc-800">
                    {product.specs}
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="condition" className="mt-0">
                <div className="space-y-8">
                  <div className="space-y-4">
                    <h4 className="text-xl font-bold flex items-center gap-3">
                      <Star className="w-6 h-6 text-brand-accent" />
                       Kondisi Fisik
                    </h4>
                    <p className="text-zinc-300 text-lg leading-relaxed">
                      Secara keseluruhan kondisi unit <span className="font-bold text-brand-accent">{product.condition}%</span>.
                      Body masih sangat mulus dengan minim tanda-tanda pemakaian.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-xl font-bold flex items-center gap-3">
                      <Info className="w-6 h-6 text-rose-500" />
                       Detail Minus
                    </h4>
                    <div className="bg-rose-500/5 border border-rose-500/10 p-6 rounded-2xl">
                      <p className="text-rose-200">{product.minus || "Tidak ada minus sama sekali."}</p>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="guar" className="mt-0 space-y-6">
                <div className="flex items-center gap-6 p-8 bg-brand-accent/5 rounded-[2rem] border border-brand-accent/10">
                  <ShieldCheck className="w-16 h-16 text-brand-accent shrink-0" />
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-2">Jaminan Kualitas Rstore</h4>
                    <p className="text-zinc-400 leading-relaxed italic">{product.guarantee}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
                  <div className="p-6 bg-zinc-900 rounded-2xl space-y-3">
                    <h5 className="font-bold">Unit Pengganti</h5>
                    <p className="text-xs text-zinc-500">Tukar unit jika ditemukan kerusakan hardware fatal.</p>
                  </div>
                  <div className="p-6 bg-zinc-900 rounded-2xl space-y-3">
                    <h5 className="font-bold">Refund 100%</h5>
                    <p className="text-xs text-zinc-500">Uang kembali utuh jika barang tidak sesuai deskripsi.</p>
                  </div>
                  <div className="p-6 bg-zinc-900 rounded-2xl space-y-3">
                    <h5 className="font-bold">Support 24/7</h5>
                    <p className="text-xs text-zinc-500">Konsultasi gratis selamanya mengenai gadget yang dibeli.</p>
                  </div>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

function ProductDetailSkeleton() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <Skeleton className="aspect-square rounded-[2.5rem] bg-brand-gray" />
          <div className="space-y-8">
            <div className="space-y-4">
              <Skeleton className="h-6 w-24 bg-brand-gray" />
              <Skeleton className="h-16 w-full bg-brand-gray" />
              <Skeleton className="h-12 w-48 bg-brand-gray" />
            </div>
            <Skeleton className="h-32 w-full bg-brand-gray rounded-2xl" />
            <Skeleton className="h-64 w-full bg-brand-gray rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductNotFound() {
  return (
    <div className="pt-32 pb-24 text-center">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold">Produk Tidak Ditemukan</h1>
        <Link to="/products">
          <Button className="mt-8 bg-brand-accent text-brand-black">Kembali ke Katalog</Button>
        </Link>
      </div>
    </div>
  );
}
