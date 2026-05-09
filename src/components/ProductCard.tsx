import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShoppingBag, Star, Smartphone, Laptop, Camera, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Product } from '@/types';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const formatPriceK = (price: number) => {
    return `Rp ${(price / 1000).toLocaleString('id-ID')}k`;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Ready': return 'bg-emerald-500 text-black';
      case 'Sold': return 'bg-red-500 text-white';
      case 'Booking': return 'bg-blue-500 text-white';
      default: return 'bg-zinc-500 text-white';
    }
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="h-full"
    >
      <div className="group bg-[#151515] border border-white/5 rounded-3xl p-5 h-full flex flex-col justify-between hover:border-emerald-500/30 transition-all">
        <Link to={`/products/${product.id}`} className="block relative">
          <div className="absolute top-2 left-2 z-10 flex flex-col gap-2">
            <span className={cn("px-3 py-1 text-[10px] font-bold rounded-full uppercase", getStatusBadge(product.status))}>
              {product.status}
            </span>
            <span className="px-3 py-1 bg-white/10 backdrop-blur-sm text-white text-[10px] font-bold rounded-full uppercase">
              Kondisi {product.condition}%
            </span>
          </div>
          <div className="w-full aspect-[4/3] bg-[#0A0A0A] rounded-2xl flex items-center justify-center overflow-hidden border border-white/5 relative">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-white/10 text-3xl font-black italic uppercase text-center px-4 leading-none select-none">
                  {product.brand} {product.category}
                </div>
             </div>
          </div>
        </Link>
        
        <div className="mt-4 flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-1 h-12">
            <h3 className="text-lg font-bold text-white line-clamp-2 leading-tight">{product.name}</h3>
            <span className="text-emerald-500 font-bold tracking-tight whitespace-nowrap ml-2">
              {formatPriceK(product.price)}
            </span>
          </div>
          <p className="text-gray-500 text-xs mb-4 line-clamp-2 min-h-[2rem]">
            {product.specs?.split(',').slice(0, 3).join(' • ') || `${product.brand} • ${product.category} • ${product.condition}%`}
          </p>
          
          <div className="flex gap-2 mt-auto">
            <a 
              href={`https://wa.me/6281234567890?text=Halo Admin, saya tertarik dengan ${product.name}`}
              className="flex-1 py-2.5 bg-emerald-600/10 hover:bg-emerald-600 text-emerald-500 hover:text-white rounded-xl text-xs font-bold transition-all border border-emerald-500/20 text-center"
            >
              WhatsApp
            </a>
            <Link 
              to={`/products/${product.id}`}
              className="px-4 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 flex items-center justify-center"
            >
              <ChevronRight className="w-4 h-4 text-white" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
