'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Users, Award, Globe, TrendingUp, CheckCircle, Target } from 'lucide-react';

export default function AboutPage() {
  const team = [
    {
      name: 'Mehmet Koca',
      position: 'Genel Müdür',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: '15+ yıl uluslararası ticaret deneyimi'
    },
    {
      name: 'Ayşe Demir',
      position: 'İhracat Müdürü',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Avrupa pazarları uzmanı'
    },
    {
      name: 'Can Yılmaz',
      position: 'Lojistik Müdürü',
      image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Uluslararası lojistik uzmanı'
    },
    {
      name: 'Zeynep Arslan',
      position: 'Kalite Kontrol Uzmanı',
      image: 'https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Sertifikasyon ve uygunluk uzmanı'
    }
  ];

  const values = [
    {
      icon: Target,
      title: 'Misyonumuz',
      description: 'Türk işletmelerinin Avrupa pazarlarına güvenli ve karlı bir şekilde açılmasını sağlamak, kaliteli ürünleri doğru pazarlarda buluşturmak.'
    },
    {
      icon: Globe,
      title: 'Vizyonumuz',
      description: 'Avrupa-Türkiye arasında güvenilir ticaret köprüsü olmak, sürdürülebilir iş ortaklıkları kurmak.'
    },
    {
      icon: Award,
      title: 'Değerlerimiz',
      description: 'Güvenilirlik, şeffaflık, müşteri odaklılık ve sürekli gelişim ilkelerimizle hareket ediyoruz.'
    }
  ];

  const milestones = [
    { year: '2010', event: 'BYS KOCA İTHALAT & İHRACAAT kuruldu' },
    { year: '2012', event: 'İlk Avrupa ortaklığı (Almanya)' },
    { year: '2015', event: 'ISO 9001 kalite sertifikası alındı' },
    { year: '2018', event: '5 ülkede tedarikçi ağı kuruldu' },
    { year: '2020', event: 'Private Label hizmetleri başlatıldı' },
    { year: '2022', event: '8 ülkeye ihracat ağı genişletildi' },
    { year: '2024', event: '500+ başarılı proje tamamlandı' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 to-blue-700 text-white py-20">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-10"></div>
        <div className="relative container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Hakkımızda
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 mb-8">
              2010'dan beri Avrupa pazarlarında güvenilir iş ortağınız
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Hikayemiz
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                BYS KOCA İTHALAT & İHRACAAT, 2010 yılında Türk işletmelerinin uluslararası 
                pazarlara açılma hayaliyle kuruldu. Kurucu ortaklarımızın 15+ yıllık uluslararası 
                ticaret deneyimi ile başlayan yolculuğumuz, bugün 8 ülkede güçlü tedarikçi ağına sahip 
                bir şirkete dönüştü.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                İlk günden itibaren "Doğru Ürün, Doğru Pazar, Doğru Zaman" mottosuyla hareket ederek, 
                müşterilerimizin ihtiyaçlarına özel çözümler geliştirdik. Kalite, güvenilirlik ve 
                müşteri memnuniyeti odaklı yaklaşımımızla sektörde saygın bir konum edindik.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">14+</div>
                  <div className="text-gray-600">Yıl Deneyim</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
                  <div className="text-gray-600">Tamamlanan Proje</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <Image
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="BYS KOCA Ofis"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Misyon, Vizyon & Değerlerimiz
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-lg text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Yolculuğumuz
            </h2>
            <p className="text-xl text-gray-600">
              14 yıllık başarı hikayemizin önemli dönüm noktaları
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex items-center mb-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                  <div className="text-2xl font-bold text-blue-600 mb-2">
                    {milestone.year}
                  </div>
                  <div className="text-gray-700">
                    {milestone.event}
                  </div>
                </div>
                <div className="w-4 h-4 bg-blue-600 rounded-full relative">
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div className="flex-1"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Ekibimiz
            </h2>
            <p className="text-xl text-gray-600">
              Alanında uzman, deneyimli profesyonellerden oluşan ekibimiz
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="relative h-64">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 font-medium mb-3">
                    {member.position}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {member.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Sertifikalarımız
            </h2>
            <p className="text-xl text-gray-600">
              Kalite ve güvenilirliğimizi belgeleyen sertifikalarımız
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'ISO 9001:2015', description: 'Kalite Yönetim Sistemi' },
              { name: 'CE Uygunluk', description: 'Avrupa Uygunluk Sertifikası' },
              { name: 'EAC Sertifikası', description: 'Avrasya Ekonomik Birliği' }
            ].map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl text-center hover:from-blue-100 hover:to-blue-200 transition-all"
              >
                <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-6">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {cert.name}
                </h3>
                <p className="text-gray-600">
                  {cert.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}