'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { 
  CheckCircle, 
  TrendingUp, 
  Clock, 
  Globe, 
  Award,
  Users,
  Target,
  ArrowRight
} from 'lucide-react';

export default function VakalarPage() {
  const caseStudies = [
    {
      id: 1,
      title: 'Almanya - İnşaat Malzemeleri Konsolidasyon Projesi',
      client: 'Alman İnşaat Firması',
      country: 'Almanya',
      category: 'İnşaat Malzemeleri',
      duration: '12 ay',
      savings: '€50,000/yıl',
      image: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=800',
      challenge: 'Müşteri, çok sayıda küçük tedarikçiden aldığı inşaat malzemelerinde yüksek lojistik maliyetleri yaşıyordu.',
      solution: 'Aylık 2 konteyner konsolidasyon sistemi kurarak tek noktadan tedarik sağladık.',
      results: [
        '%12 maliyet düşüşü',
        '€50K yıllık tasarruf',
        '%98 zamanında teslimat',
        'Tek tedarikçi avantajı'
      ],
      metrics: {
        costReduction: '12%',
        timeImprovement: '30%',
        qualityScore: '98%'
      }
    },
    {
      id: 2,
      title: 'İngiltere - Cam Ürünleri Tedariki',
      client: 'UK Dekorasyon Şirketi',
      country: 'İngiltere',
      category: 'Cam Ürünleri',
      duration: '8 ay',
      savings: '5K parça/ay',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      challenge: 'UK pazarına uygun, kaliteli dekoratif cam ürün tedariki ve düzenli stok yönetimi ihtiyacı.',
      solution: 'CE sertifikalı cam ürünler tedarik edip, düzenli stok yönetimi sistemi kurduk.',
      results: [
        '5,000 parça/ay üretim',
        '6 ay ROI süresi',
        'CE uygunluk',
        'Düzenli stok yönetimi'
      ],
      metrics: {
        productionVolume: '5K/ay',
        marketShare: '15%',
        customerSatisfaction: '96%'
      }
    },
    {
      id: 3,
      title: 'Hollanda - Mobilya Ürünleri Tedarik Zinciri',
      client: 'Hollandalı Mobilya Zinciri',
      country: 'Hollanda',
      category: 'Mobilya Ürünleri',
      duration: '18 ay',
      savings: '200+ parça/ay',
      image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800',
      challenge: 'Kaliteli mobilya ürünlerinde düzenli tedarik ve düşük iade oranı hedefi.',
      solution: 'Denizyolu LCL ile maliyet optimizasyonu ve sıkı kalite kontrol sistemi kurduk.',
      results: [
        '200+ parça/ay teslimat',
        '%<1 iade oranı',
        'FSC sertifikalı ürünler',
        'Düzenli stok yönetimi'
      ],
      metrics: {
        returnRate: '<1%',
        deliveryTime: '4-5 hafta',
        qualityScore: '99%'
      }
    },
    {
      id: 4,
      title: 'Fransa - İnşaat Malzemeleri',
      client: 'Fransız İnşaat Distribütörü',
      country: 'Fransa',
      category: 'İnşaat Malzemeleri',
      duration: '24 ay',
      savings: '€75,000/yıl',
      image: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=800',
      challenge: 'Çok çeşitli inşaat malzemelerinde tek tedarikçi çözümü arayışı.',
      solution: 'Geniş ürün portföyü ile tek noktadan tedarik ve özel depolama hizmeti sunduk.',
      results: [
        '200+ ürün çeşidi',
        '€75K yıllık tasarruf',
        'Just-in-time teslimat',
        'Özel depolama hizmeti'
      ],
      metrics: {
        productRange: '200+',
        costSaving: '€75K',
        deliveryAccuracy: '99.5%'
      }
    },
    {
      id: 5,
      title: 'İspanya - Cam Ürünleri Konsolidasyonu',
      client: 'İspanyol Dekorasyon Şirketi',
      country: 'İspanya',
      category: 'Cam Ürünleri',
      duration: '15 ay',
      savings: '€35,000/yıl',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      challenge: 'Dekoratif cam ürünlerinde maliyet optimizasyonu ve güvenli taşıma çözümleri.',
      solution: 'Özel ambalajlama ile konsolidasyon ve güvenli teslimat sistemi kurduk.',
      results: [
        'CE sertifikalı',
        '€35K yıllık tasarruf',
        '%0 kırılma oranı',
        'Güvenli taşıma'
      ],
      metrics: {
        ecoImpact: '20% azalım',
        costReduction: '15%',
        clientSatisfaction: '97%'
      }
    },
    {
      id: 6,
      title: 'Avusturya - Elektronik Aksesuar Tedariki',
      client: 'Avusturyalı Elektronik Mağazası',
      country: 'Avusturya',
      category: 'Elektronik Aksesuar',
      duration: '10 ay',
      savings: '€25,000/yıl',
      image: 'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=800',
      challenge: 'Hızla değişen teknoloji trendlerine uygun aksesuar tedariki ve stok yönetimi.',
      solution: 'Trend analizi ile proaktif stok yönetimi ve hızlı teslimat sistemi geliştirdik.',
      results: [
        'Trend bazlı stok',
        '€25K yıllık tasarruf',
        '2 hafta teslimat',
        'Sıfır stok fazlası'
      ],
      metrics: {
        stockTurnover: '12x/yıl',
        trendAccuracy: '85%',
        deliverySpeed: '2 hafta'
      }
    }
  ];

  const stats = [
    { number: '500+', label: 'Tamamlanan Proje' },
    { number: '€2M+', label: 'Toplam Tasarruf' },
    { number: '%98', label: 'Başarı Oranı' },
    { number: '8', label: 'Ülkede Faaliyet' }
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
              Yaptığımız İşler
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 mb-8">
              Müşterilerimizle birlikte gerçekleştirdiğimiz başarı hikayeleri
            </p>
            <p className="text-lg text-blue-100 max-w-3xl">
              14+ yıllık deneyimimizle Avrupa pazarlarında gerçekleştirdiğimiz 
              projeler ve elde ettiğimiz sonuçlar.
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

      {/* Case Studies */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Başarı Hikayelerimiz
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Farklı sektörlerden müşterilerimizle gerçekleştirdiğimiz projeler
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {caseStudies.map((caseStudy, index) => (
              <motion.div
                key={caseStudy.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
              >
                <div className="relative h-48">
                  <Image
                    src={caseStudy.image}
                    alt={caseStudy.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {caseStudy.country}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                      {caseStudy.category}
                    </span>
                    <span className="text-sm text-gray-500">
                      {caseStudy.duration}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {caseStudy.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4">
                    <strong>Müşteri:</strong> {caseStudy.client}
                  </p>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Zorluk:</h4>
                    <p className="text-gray-600 text-sm">
                      {caseStudy.challenge}
                    </p>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Çözüm:</h4>
                    <p className="text-gray-600 text-sm">
                      {caseStudy.solution}
                    </p>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Sonuçlar:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {caseStudy.results.map((result, resultIndex) => (
                        <div key={resultIndex} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600 mb-1">
                        {caseStudy.savings}
                      </div>
                      <div className="text-sm text-gray-500">
                        Toplam Tasarruf/Başarı
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Başarı Metodumuz
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Her projede uyguladığımız kanıtlanmış yaklaşım
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Target,
                title: 'Analiz',
                description: 'Detaylı ihtiyaç analizi ve hedef belirleme'
              },
              {
                icon: Users,
                title: 'Planlama',
                description: 'Özel çözüm tasarımı ve kaynak planlaması'
              },
              {
                icon: Clock,
                title: 'Uygulama',
                description: 'Aşamalı uygulama ve sürekli takip'
              },
              {
                icon: Award,
                title: 'Optimizasyon',
                description: 'Sonuç ölçümü ve sürekli iyileştirme'
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center mx-auto mb-6">
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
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
              Siz de Başarı Hikayenizi Yazın
            </h2>
            <p className="text-xl mb-10 max-w-3xl mx-auto text-blue-100">
              Deneyimli ekibimizle birlikte projenizi başarıya ulaştırın. 
              Size özel çözümler geliştirmek için hemen iletişime geçin.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-yellow-500 text-black px-8 py-4 rounded-lg font-semibold hover:bg-yellow-400 transition-all transform hover:scale-105">
                Projenizi Konuşalım
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-all">
                Referansları İnceleyin
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}