'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { 
  Globe, 
  MapPin, 
  TrendingUp, 
  Users, 
  CheckCircle,
  ArrowRight,
  Truck,
  Clock,
  Euro
} from 'lucide-react';

export default function UlkelerPage() {
  const countries = [
    {
      id: 1,
      name: 'Almanya',
      flag: '🇩🇪',
      capital: 'Berlin',
      marketSize: '€3.8T',
      population: '83M',
      tradingYears: '12 yıl',
      mainProducts: ['İnşaat Malzemeleri', 'Cam Ürünleri', 'Ev Aletleri'],
      keyPartners: 15,
      monthlyVolume: '2 konteyner',
      advantages: [
        'Avrupa\'nın en büyük ekonomisi',
        'Güçlü endüstriyel altyapı',
        'Yüksek kalite standartları',
        'İstikrarlı ticaret ortamı'
      ],
      image: 'https://images.pexels.com/photos/161901/berlin-cathedral-dom-berlin-building-161901.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 2,
      name: 'Fransa',
      flag: '🇫🇷',
      capital: 'Paris',
      marketSize: '€2.9T',
      population: '68M',
      tradingYears: '10 yıl',
      mainProducts: ['Mobilya Ürünleri', 'Gıda Dışı Tüketim', 'Cam Ürünleri'],
      keyPartners: 12,
      monthlyVolume: '1.5 konteyner',
      advantages: [
        'Lüks ve kalite odaklı pazar',
        'Güçlü perakende sektörü',
        'Yenilikçi ürün talebi',
        'Premium marka tercihi'
      ],
      image: 'https://images.pexels.com/photos/161853/eiffel-tower-paris-france-tower-161853.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 3,
      name: 'Hollanda',
      flag: '🇳🇱',
      capital: 'Amsterdam',
      marketSize: '€900B',
      population: '17M',
      tradingYears: '8 yıl',
      mainProducts: ['Ev & Mutfak', 'Elektronik', 'Yapı Malzemeleri'],
      keyPartners: 8,
      monthlyVolume: '1 konteyner',
      advantages: [
        'Avrupa\'nın lojistik merkezi',
        'Yüksek satın alma gücü',
        'Sürdürülebilirlik odağı',
        'Teknoloji dostu pazar'
      ],
      image: 'https://images.pexels.com/photos/208701/pexels-photo-208701.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 4,
      name: 'İngiltere',
      flag: '🇬🇧',
      capital: 'Londra',
      marketSize: '€2.8T',
      population: '67M',
      tradingYears: '9 yıl',
      mainProducts: ['Cam Ürünleri', 'Ev Aletleri', 'Tüketim Malları'],
      keyPartners: 10,
      monthlyVolume: '1.2 konteyner',
      advantages: [
        'Güçlü e-ticaret pazarı',
        'Marka odaklı tüketim',
        'Yüksek kalite beklentisi',
        'İngilizce iletişim avantajı'
      ],
      image: 'https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 5,
      name: 'İspanya',
      flag: '🇪🇸',
      capital: 'Madrid',
      marketSize: '€1.4T',
      population: '47M',
      tradingYears: '6 yıl',
      mainProducts: ['İnşaat Malzemeleri', 'Gıda Dışı', 'Mobilya Ürünleri'],
      keyPartners: 6,
      monthlyVolume: '0.8 konteyner',
      advantages: [
        'Büyüyen ekonomi',
        'Rekabetçi fiyat hassasiyeti',
        'Güney Avrupa kapısı',
        'Turizm sektörü desteği'
      ],
      image: 'https://images.pexels.com/photos/1388030/pexels-photo-1388030.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 6,
      name: 'Avusturya',
      flag: '🇦🇹',
      capital: 'Viyana',
      marketSize: '€450B',
      population: '9M',
      tradingYears: '5 yıl',
      mainProducts: ['Elektronik', 'Cam Ürünleri', 'İnşaat Malzemeleri'],
      keyPartners: 4,
      monthlyVolume: '0.5 konteyner',
      advantages: [
        'Yüksek yaşam standardı',
        'Kalite odaklı pazar',
        'Orta Avrupa merkezi',
        'İstikrarlı ekonomi'
      ],
      image: 'https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 7,
      name: 'Bosna Hersek',
      flag: '🇧🇦',
      capital: 'Saraybosna',
      marketSize: '€20B',
      population: '3M',
      tradingYears: '4 yıl',
      mainProducts: ['Tüketim Malları', 'Ev Eşyaları', 'Mobilya Ürünleri'],
      keyPartners: 3,
      monthlyVolume: '0.3 konteyner',
      advantages: [
        'Gelişen pazar potansiyeli',
        'Türk ürünlerine yakınlık',
        'Rekabetçi fiyat avantajı',
        'Kültürel benzerlik'
      ],
      image: 'https://images.pexels.com/photos/3566226/pexels-photo-3566226.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 8,
      name: 'Karadağ',
      flag: '🇲🇪',
      capital: 'Podgorica',
      marketSize: '€5B',
      population: '630K',
      tradingYears: '3 yıl',
      mainProducts: ['Turizm Ürünleri', 'Tüketim Malları', 'Ev Eşyaları'],
      keyPartners: 2,
      monthlyVolume: '0.2 konteyner',
      advantages: [
        'Turizm odaklı ekonomi',
        'Küçük ama büyüyen pazar',
        'Euro kullanımı',
        'Adriyatik kıyısı avantajı'
      ],
      image: 'https://images.pexels.com/photos/3566226/pexels-photo-3566226.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  const stats = [
    { number: '8', label: 'Aktif Ülke' },
    { number: '70+', label: 'Tedarikçi Partner' },
    { number: '€5M+', label: 'Yıllık Ticaret Hacmi' },
    { number: '14+', label: 'Yıl Deneyim' }
  ];

  const tradingAdvantages = [
    {
      icon: Globe,
      title: 'Geniş Coğrafi Yayılım',
      description: 'Batı Avrupa\'dan Balkanlar\'a kadar geniş pazar erişimi'
    },
    {
      icon: Truck,
      title: 'Optimize Lojistik',
      description: 'Her ülkeye özel lojistik çözümleri ve konsolidasyon'
    },
    {
      icon: Users,
      title: 'Yerel Ortaklıklar',
      description: 'Her ülkede güvenilir yerel tedarikçi ve distribütör ağı'
    },
    {
      icon: CheckCircle,
      title: 'Uygunluk Sertifikaları',
      description: 'Tüm ülkelerin mevzuatına uygun sertifikasyon desteği'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 to-blue-700 text-white py-20">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-10"></div>
        <div className="relative container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Çalıştığımız Ülkeler
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 mb-8">
              Avrupa'nın önde gelen pazarlarında güçlü tedarikçi ağımız
            </p>
            <p className="text-lg text-blue-100 max-w-3xl">
              14+ yıllık deneyimimizle 8 ülkede kurduğumuz güçlü ortaklıklar 
              sayesinde işinizi Avrupa pazarlarına güvenle taşıyoruz.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Countries Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Pazar Detayları
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Her ülkenin kendine özgü pazar dinamikleri ve fırsatları
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {countries.map((country, index) => (
              <motion.div
                key={country.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
              >
                <div className="relative h-48">
                  <Image
                    src={country.image}
                    alt={country.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 flex items-center space-x-2">
                      <span className="text-2xl">{country.flag}</span>
                      <span className="font-semibold text-gray-900">{country.name}</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">Başkent: {country.capital}</span>
                      </div>
                      <div className="flex items-center space-x-2 mb-2">
                        <Euro className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">Pazar: {country.marketSize}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">Nüfus: {country.population}</span>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">Deneyim: {country.tradingYears}</span>
                      </div>
                      <div className="flex items-center space-x-2 mb-2">
                        <TrendingUp className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">Partner: {country.keyPartners}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Truck className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">Hacim: {country.monthlyVolume}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Ana Ürün Grupları:</h4>
                    <div className="flex flex-wrap gap-2">
                      {country.mainProducts.map((product, productIndex) => (
                        <span
                          key={productIndex}
                          className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                        >
                          {product}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Pazar Avantajları:</h4>
                    <div className="space-y-2">
                      {country.advantages.map((advantage, advantageIndex) => (
                        <div key={advantageIndex} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{advantage}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
                    <span>Detaylı Bilgi Al</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trading Advantages */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Çok Ülkeli Ticaret Avantajlarımız
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Geniş coğrafi yayılımımızın size sağladığı avantajlar
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {tradingAdvantages.map((advantage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center mx-auto mb-6">
                  <advantage.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {advantage.title}
                </h3>
                <p className="text-gray-600">
                  {advantage.description}
                </p>
              </motion.div>
            ))}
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
              Hangi Ülkeye Açılmak İstiyorsunuz?
            </h2>
            <p className="text-xl mb-10 max-w-3xl mx-auto text-blue-100">
              Uzman ekibimizle birlikte hedef pazarınızı analiz edelim ve 
              size özel giriş stratejisi geliştirelim.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-yellow-500 text-black px-8 py-4 rounded-lg font-semibold hover:bg-yellow-400 transition-all transform hover:scale-105">
                Pazar Analizi İste
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-all">
                Ülke Rehberi İndir
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}