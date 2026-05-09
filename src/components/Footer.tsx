import { Link } from 'react-router-dom';
import { Smartphone, Laptop, Camera, Mail, Phone, MapPin, Instagram, Youtube, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-zinc-800 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <span className="bg-emerald-500 w-1.5 h-6 rounded-full"></span>
              <span className="text-xl font-bold tracking-tighter text-white">
                Rstore<span className="text-emerald-500">.tpi</span>
              </span>
            </Link>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
              Platform jual beli barang elektronik bekas berkualitas premium. Kami menjamin setiap unit telah melalui tahap sortir ketat 32 poin inspeksi.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-all">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Kategori</h4>
            <ul className="space-y-4 text-zinc-400 text-sm">
              <li><Link to="/products?category=Laptop" className="hover:text-brand-accent transition-colors">Laptop</Link></li>
              <li><Link to="/products?category=Smartphone" className="hover:text-brand-accent transition-colors">Smartphone</Link></li>
              <li><Link to="/products?category=Kamera" className="hover:text-brand-accent transition-colors">Kamera</Link></li>
              <li><Link to="/products?category=Console" className="hover:text-brand-accent transition-colors">Console</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Pusat Bantuan</h4>
            <ul className="space-y-4 text-zinc-400 text-sm">
              <li><Link to="/trade-in" className="hover:text-brand-accent transition-colors">Trade-In</Link></li>
              <li><Link to="/request" className="hover:text-brand-accent transition-colors">Request Barang</Link></li>
              <li><Link to="#" className="hover:text-brand-accent transition-colors">FAQ</Link></li>
              <li><Link to="#" className="hover:text-brand-accent transition-colors">Garansi</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Kontak Kami</h4>
            <ul className="space-y-4 text-zinc-400 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-accent shrink-0" />
                <span>Jl. Ahmad Yani No. 12, Tanjungpinang, Kepulauan Riau</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-accent shrink-0" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-accent shrink-0" />
                <span>admin@rstore.tpi</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-xs text-center md:text-left">
            © 2026 Rstore.tpi. All rights reserved. Built with precision for gadget enthusiasts.
          </p>
          <div className="flex gap-6 text-zinc-500 text-xs">
            <Link to="#" className="hover:text-white">Privacy Policy</Link>
            <Link to="#" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
