'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Globe, 
  Truck, 
  Package, 
  FileText, 
  Search, 
  CheckCircle,
  ArrowRight,
  Shield,
  Clock,
  Users
} from 'lucide-react';

export default function HizmetlerPage() {
  const services = [
    {
      icon: Globe,
      title: 'İthalat Temini',
      description: 'Avrupa\'dan kaliteli ürün tedariki, tedarikçi bulma ve kalite kontrol hizmetleri',
      features: [
        'Tedarikçi araştırması ve değerlendirmesi',
        'Kalite kontrol ve fabrika denetimi',
        'Incoterms danışmanlığı',
        'Ödeme yöntemleri güvencesi'
      ],
      color: 'from-blue-600 to-blue-700'
    },
    {
      icon: Truck,
      title: 'İhracat Operasyonu',
      description: 'Türkiye\'den Avrupa\'ya güvenli ve hızlı ihracat çözümleri',
      features: [
        'Profesyonel paketleme hizmetleri',
        'Gümrük işlemleri yönetimi',
        'ATR/EUR.1 sertifika desteği',
        'Menşe belgesi hazırlama'
      ],
      color: 'from-green-600 to-green-700'
    },
    {
      icon: Package,
      title: 'Lojistik & Depolama',
      description: 'Karayolu, denizyolu ve havayolu ile konsolidasyon hizmetleri',
      features: [
        'Multimodal taşımacılık çözümleri',
        'Konsolidasyon ile maliyet optimizasyonu',
        'Geçici depolama hizmetleri',
        'Kargo takip sistemi'
      ],
      color: 'from-purple-600 to-purple-700'
    },
    {
      icon: FileText,
      title: 'Etiketleme ve Ambalaj Danışmanlığı',
      description: 'Avrupa standartlarına uygun etiketleme ve ambalaj danışmanlığı',
      features: [
        'Mevzuat uygun etiketleme',
        'Çok dilli etiket hazırlama',
        'Mevzuat uygunluk kontrolü',
        'Ambalaj standartları danışmanlığı'
      ],
      color: 'from-orange-600 to-orange-700'
    },
    {
      icon: Search,
      title: 'Pazar ve Fiyat Araştırması',
      description: 'Detaylı pazar analizi ve rekabet araştırması hizmetleri',
      features: [
        'Rakip analizi ve fiyat karşılaştırması',
        'Pazar potansiyeli değerlendirmesi',
        'Numune yönetimi ve testleri',
        'Trend analizi raporları'
      ],
      color: 'from-red-600 to-red-700'
    }
  ];

  const processSteps = [
    {
      step: '01',
      title: 'İhtiyaç Analizi',
      description: 'Detaylı görüşme ile ihtiyaçlarınızı belirliyoruz'
    },
    {
      step: '02',
      title: 'Teklif Hazırlama',
      description: '72 saat içinde size özel teklif sunuyoruz'
    },
    {
      step: '03',
      title: 'Uygulama',
      description: 'Uzman ekibimizle projenizi hayata geçiriyoruz'
    },
    {
      step: '04',
      title: 'Takip & Destek',
      description: 'Süreç boyunca size destek sağlıyoruz'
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
              Hizmetlerimiz
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 mb-8">
              Avrupa pazarlarında başarınız için kapsamlı çözümler
            </p>
            <p className="text-lg text-blue-100 max-w-3xl">
              İthalat-ihracat süreçlerinizin her aşamasında yanınızdayız. 
              Tedarikten teslimat sonrasına kadar tüm ihtiyaçlarınızı karşılıyoruz.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Kapsamlı Hizmet Portföyümüz
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Her aşamada profesyonel destek ile işinizi büyütün
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-8"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-lg flex items-center justify-center mb-6`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Link
                    href="/iletisim"
                    className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
                  >
                    Detaylı Bilgi Al
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Çalışma Sürecimiz
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              4 adımda başarıya ulaşın
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center relative"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-white">{step.step}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full">
                    <ArrowRight className="w-6 h-6 text-blue-300 mx-auto" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Neden BYS KOCA?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                14+ yıllık deneyimimiz ve güçlü Avrupa ağımız ile 
                işinizi güvenle büyütün.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Shield className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Güvenilir Ortaklık</h3>
                    <p className="text-gray-600">500+ başarılı proje ile kanıtlanmış güvenilirlik</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Hızlı Çözüm</h3>
                    <p className="text-gray-600">72 saat içinde teklif, 4-6 hafta teslim</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Uzman Ekip</h3>
                    <p className="text-gray-600">Alanında uzman, deneyimli profesyoneller</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Ücretsiz Danışmanlık</h3>
                <p className="text-blue-100 mb-6">
                  İhtiyaçlarınızı değerlendirip size özel çözüm önerisi sunuyoruz.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span>Detaylı pazar analizi</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span>Maliyet optimizasyonu</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span>Risk değerlendirmesi</span>
                  </div>
                </div>
                <Link
                  href="/iletisim"
                  className="inline-block mt-6 bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
                >
                  Hemen Başlayın
                </Link>
              </div>
            </motion.div>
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
              Projenizi Konuşalım
            </h2>
            <p className="text-xl mb-10 max-w-3xl mx-auto text-blue-100">
              Uzman ekibimiz ile ihtiyaçlarınızı değerlendirip, 
              size özel çözüm önerisi hazırlayalım.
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