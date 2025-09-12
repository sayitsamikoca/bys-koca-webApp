'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Globe, 
  Clock, 
  Shield, 
  TrendingUp, 
  ArrowRight, 
  CheckCircle,
  Users,
  Award,
  Truck
} from 'lucide-react';

export default function HomePage() {
  const stats = [
    { number: '8+', label: 'Ülkeye İhracat' },
    { number: '72', label: 'Saat Teklif Süresi' },
    { number: '%98', label: 'Müşteri Memnuniyeti' },
    { number: '500+', label: 'Tamamlanan Proje' },
  ];

  const features = [
    {
      icon: Globe,
      title: 'Avrupa Ağı',
      description: 'Almanya, Fransa, Hollanda ve 5 ülkede güçlü tedarikçi ağımız'
    },
    {
      icon: Clock,
      title: 'Hızlı Tedarik',
      description: '72 saat içinde teklif, 4-6 hafta teslim süresi'
    },
    {
      icon: TrendingUp,
      title: 'Uygun Maliyet',
      description: 'Konsolidasyon ile %15\'e varan lojistik tasarrufu'
    },
    {
      icon: Shield,
      title: 'Uygunluk & Sertifikalar',
      description: 'CE, LFGB, EAC ve tüm gerekli sertifikalar'
    },
  ];

  const countries = [
    'Almanya', 'Fransa', 'Hollanda', 'İngiltere', 
    'İspanya', 'Avusturya', 'Bosna Hersek', 'Karadağ'
  ];

  const productCategories = [
    {
      title: 'Ev & Mutfak',
      description: 'Elektrikli ev aletleri, tencere takımları',
      image: 'https://images.pexels.com/photos/4099354/pexels-photo-4099354.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      title: 'Cam Ürünleri',
      description: 'Dekoratif cam, endüstriyel cam ürünleri',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      title: 'Mobilya Ürünleri',
      description: 'Ofis mobilyaları, ev mobilyaları',
      image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      title: 'İnşaat Malzemeleri',
      description: 'Yapı malzemeleri, inşaat ekipmanları',
      image: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
  ];

  const cases = [
    {
      title: 'Almanya - İnşaat Malzemeleri Konsolidasyon',
      description: 'Aylık 2 konteyner konsolidasyon ile %12 maliyet düşüşü',
      metrics: '€50K tasarruf/yıl'
    },
    {
      title: 'İngiltere - Cam Ürünleri Tedariki',
      description: 'UK pazarına özel dekoratif cam ürün tedariki',
      metrics: '5K parça/ay'
    },
    {
      title: 'Hollanda - Mobilya Ürünleri',
      description: 'Denizyolu LCL ile kaliteli mobilya teslimi, %<1 iade',
      metrics: '200+ parça/ay'
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-10"></div>
        
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                BYS KOCA
                <span className="block text-2xl lg:text-3xl font-normal text-blue-200 mt-2">
                  Sınırları Aşan Tedarik
                </span>
              </h1>
              <p className="text-xl lg:text-2xl mb-8 text-blue-100 max-w-2xl">
                Doğru Ürün, Doğru Pazar, Doğru Zaman.
              </p>
              <p className="text-lg mb-10 text-blue-100 max-w-3xl">
                Avrupa pazarına güvenilir ithalat-ihracat çözümleri sunuyoruz. 
                8+ ülkede güçlü tedarikçi ağımız ile işinizi büyütün.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/iletisim"
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-4 rounded-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all transform hover:scale-105 text-center"
              >
                Teklif Al
              </Link>
              <Link
                href="/katalog.pdf"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-all text-center"
              >
                Katalog İndir
              </Link>
              <Link
                href="https://wa.me/905550000000"
                className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-all text-center"
              >
                WhatsApp
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <div className="relative bg-white/10 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl lg:text-4xl font-bold text-yellow-400 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm lg:text-base text-blue-100">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Neden BYS KOCA?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Avrupa pazarında 10+ yıllık deneyimimiz ile güvenilir çözümler sunuyoruz
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Countries */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Çalıştığımız Ülkeler
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Avrupa'nın önde gelen pazarlarında güçlü tedarikçi ağımız
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {countries.map((country, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg text-center hover:from-blue-100 hover:to-blue-200 transition-all cursor-pointer"
              >
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900">{country}</h3>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/ulkeler"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
            >
              Tüm Ülkeleri Görüntüle
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Seçili Ürün Grupları
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Geniş ürün portföyümüzden öne çıkan kategoriler
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {productCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {category.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {category.description}
                  </p>
                  <div className="flex items-center text-blue-600 font-semibold">
                    Detayları Görüntüle
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/urunler"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Tüm Ürünleri Görüntüle
            </Link>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Tamamlanan İşler
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Müşterilerimizle birlikte gerçekleştirdiğimiz başarı hikayeleri
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cases.map((caseStudy, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl hover:from-blue-100 hover:to-blue-200 transition-all"
              >
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-6">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {caseStudy.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {caseStudy.description}
                </p>
                <div className="text-2xl font-bold text-blue-600">
                  {caseStudy.metrics}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/vakalar"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
            >
              Tüm Vaka Çalışmalarını Görüntüle
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              İşinizi Avrupa'ya Taşımaya Hazır mısınız?
            </h2>
            <p className="text-xl mb-10 max-w-3xl mx-auto text-blue-100">
              Uzman ekibimiz ile 72 saat içinde size özel teklif hazırlayalım. 
              Ücretsiz danışmanlık için hemen iletişime geçin.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/iletisim"
                className="bg-yellow-500 text-black px-8 py-4 rounded-lg font-semibold hover:bg-yellow-400 transition-all transform hover:scale-105"
              >
                Ücretsiz Teklif Al
              </Link>
              <Link
                href="https://wa.me/905550000000"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-all"
              >
                WhatsApp'tan Yazın
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}