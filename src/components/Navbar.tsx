import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Menu, X, Smartphone, Laptop, Camera, ShoppingBag, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { 
  Sheet, 
  SheetContent, 
  SheetTrigger 
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Produk', href: '/products' },
  { name: 'Trade In', href: '/trade-in' },
  { name: 'Request', href: '/request' },
  { name: 'Admin', href: '/admin' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "glass h-16" : "bg-transparent h-20"
      )}
    >
      <div className="container mx-auto px-4 h-full flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="bg-emerald-500 w-2 h-8 rounded-full"></span>
          <span className="text-2xl font-bold tracking-tighter text-white">
            Rstore<span className="text-emerald-500">.tpi</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={cn(
                "text-sm font-medium transition-all hover:text-white pb-1",
                location.pathname === link.href 
                  ? "text-white border-b-2 border-emerald-500" 
                  : "text-gray-400 hover:text-white"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" size="icon" className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white">
            <User className="w-5 h-5" />
          </Button>
          <Link to="https://wa.me/6281234567890">
            <Button className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full text-sm font-semibold transition-all shadow-lg shadow-emerald-500/20">
              Chat Admin
            </Button>
          </Link>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" className="text-white">
                  <Menu className="w-6 h-6" />
                </Button>
              }
            />
            <SheetContent side="right" className="bg-brand-black border-zinc-800 text-white">
              <div className="flex flex-col gap-8 mt-12">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={cn(
                      "text-2xl font-bold transition-colors",
                      location.pathname === link.href ? "text-brand-accent" : "text-zinc-400"
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
                <Button className="bg-brand-accent hover:bg-brand-accent-hover text-brand-black font-bold rounded-xl h-14 mt-4">
                  Shop Now
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
