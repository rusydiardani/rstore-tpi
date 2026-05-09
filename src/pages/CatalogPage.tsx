import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, SlidersHorizontal, Sliders, ChevronDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Product, Category } from '@/types';
import ProductCard from '@/components/ProductCard';

const categories: (Category | 'All')[] = ['All', 'Laptop', 'Smartphone', 'Kamera', 'Tablet', 'Console', 'Aksesoris', 'Gadget Lainnya'];

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('category') || 'All');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                             p.brand.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'condition') return b.condition - a.condition;
        return 0; // Default: newest (assuming id is timestamp or similar)
      });
  }, [products, search, selectedCategory, sortBy]);

  const handleCategoryClick = (cat: string) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter">Katalog <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Premium Stock</span></h1>
            <p className="text-gray-500 max-w-md font-light">Temukan perangkat elektronik impian Anda dengan harga terbaik dan kondisi terjamin.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative group flex-grow md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-brand-accent transition-colors" />
              <Input
                placeholder="Cari produk atau brand..."
                className="pl-12 bg-brand-gray/50 border-zinc-800 rounded-2xl h-14 focus:border-brand-accent transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-[200px] h-14 bg-brand-gray/50 border-zinc-800 rounded-2xl">
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent className="bg-brand-gray border-zinc-800 text-white">
                <SelectItem value="newest">Terbaru</SelectItem>
                <SelectItem value="price-low">Harga Terendah</SelectItem>
                <SelectItem value="price-high">Harga Tertinggi</SelectItem>
                <SelectItem value="condition">Kondisi Terbaik</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-hide no-scrollbar">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={selectedCategory === cat ? 'default' : 'outline'}
              className={`rounded-full px-6 whitespace-nowrap transition-all ${
                selectedCategory === cat 
                  ? 'bg-brand-accent text-brand-black hover:bg-brand-accent-hover' 
                  : 'border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
              }`}
              onClick={() => handleCategoryClick(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {Array(8).fill(0).map((_, i) => (
              <div key={i} className="h-[400px] bg-brand-gray rounded-[2rem] animate-pulse" />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-32 text-center space-y-4">
            <div className="w-20 h-20 bg-brand-gray rounded-full flex items-center justify-center mx-auto mb-8">
              <Search className="w-10 h-10 text-zinc-600" />
            </div>
            <h3 className="text-2xl font-bold">Produk Tidak Ditemukan</h3>
            <p className="text-zinc-500">Coba kata kunci lain atau gunakan filter kategori.</p>
            <Button 
              variant="outline" 
              className="mt-4 border-zinc-800 rounded-xl"
              onClick={() => { setSearch(''); setSelectedCategory('All'); }}
            >
              Reset Semua Filter
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
