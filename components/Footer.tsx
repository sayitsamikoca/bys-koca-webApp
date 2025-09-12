import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <Image
                src="/logo - Düzenlendi.png"
                alt="BYS KOCA"
               width={140}
               height={70}
               className="object-contain drop-shadow-md"
              />
            </div>
            <p className="text-gray-400 mb-4">
              Avrupa pazarına güvenilir ithalat-ihracat çözümleri sunuyoruz. 
              Doğru ürün, doğru pazar, doğru zaman.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 text-gray-400 hover:text-blue-500 cursor-pointer" />
              <Twitter className="w-5 h-5 text-gray-400 hover:text-blue-400 cursor-pointer" />
              <Linkedin className="w-5 h-5 text-gray-400 hover:text-blue-600 cursor-pointer" />
              <Instagram className="w-5 h-5 text-gray-400 hover:text-pink-500 cursor-pointer" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Hızlı Linkler</h4>
            <ul className="space-y-2">
              <li><Link href="/hakkimizda" className="text-gray-400 hover:text-white">Hakkımızda</Link></li>
              <li><Link href="/hizmetler" className="text-gray-400 hover:text-white">Hizmetler</Link></li>
              <li><Link href="/urunler" className="text-gray-400 hover:text-white">Ürünler</Link></li>
              <li><Link href="/vakalar" className="text-gray-400 hover:text-white">Yaptığımız İşler</Link></li>
              <li><Link href="/blog" className="text-gray-400 hover:text-white">Blog</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Hizmetlerimiz</h4>
            <ul className="space-y-2">
              <li><Link href="/hizmetler/ithalat" className="text-gray-400 hover:text-white">İthalat Temini</Link></li>
              <li><Link href="/hizmetler/ihracat" className="text-gray-400 hover:text-white">İhracat Operasyonu</Link></li>
              <li><Link href="/hizmetler/lojistik" className="text-gray-400 hover:text-white">Lojistik & Depolama</Link></li>
              <li><Link href="/hizmetler/etiketleme" className="text-gray-400 hover:text-white">Etiketleme & Ambalaj</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">İletişim</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-blue-500" />
                <span className="text-gray-400">Aksaray, Türkiye</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-500" />
                <span className="text-gray-400">+90 555 000 00 00</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-500" />
                <span className="text-gray-400">info@byskoca.com</span>
              </div>
            </div>
            <div className="mt-4">
              <Link
                href="https://wa.me/905550000000"
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg inline-block transition-colors"
              >
                WhatsApp
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 BYS KOCA İTHALAT & İHRACAAT. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}