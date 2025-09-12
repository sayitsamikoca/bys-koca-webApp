'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Search, Filter, Grid, List, ShoppingCart, FileText, Globe, Award } from 'lucide-react';

export default function UrunlerPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'Tüm Ürünler', count: 24 },
    { id: 'gida-disi', name: 'Gıda Dışı Tüketim', count: 6 },
    { id: 'ev-mutfak', name: 'Ev & Mutfak', count: 5 },
    { id: 'cam-urunleri', name: 'Cam Ürünleri', count: 4 },
    { id: 'mobilya', name: 'Mobilya Ürünleri', count: 5 },
    { id: 'insaat', name: 'İnşaat Malzemeleri', count: 4 }
  ];

  const products = [
    {
      id: 1,
      sku: 'HK-DS100',
      name: 'Paslanmaz Çelik Tencere Seti 10 Parça',
      category: 'ev-mutfak',
      shortDesc: 'Endüksiyon uyumlu, LFGB sertifikalı premium tencere seti',
      origin: 'Türkiye',
      certificates: ['CE', 'LFGB'],
      moq: '500 set',
      leadTime: '4-6 hafta',
      incoterm: 'FOB Mersin',
      image: 'https://images.pexels.com/photos/4099354/pexels-photo-4099354.jpeg?auto=compress&cs=tinysrgb&w=400',
      specs: ['Kalınlık: 0.6mm', 'Endüksiyon uyumlu', '18/10 paslanmaz çelik']
    },
    {
      id: 2,
      sku: 'GD-CL250',
      name: 'Çok Amaçlı Temizlik Sıvısı 5L',
      category: 'gida-disi',
      shortDesc: 'Konsantre formül, çevre dostu temizlik çözümü',
      origin: 'Almanya',
      certificates: ['ECOLABEL', 'REACH'],
      moq: '1000 adet',
      leadTime: '3-4 hafta',
      incoterm: 'CIF İstanbul',
      image: 'https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=400',
      specs: ['pH: 7-8', 'Konsantre formül', 'Biyobozunur']
    },
    {
      id: 3,
      sku: 'CM-VZ150',
      name: 'Dekoratif Cam Vazo Seti 3 Parça',
      category: 'cam-urunleri',
      shortDesc: 'El yapımı cam vazo, modern tasarım',
      origin: 'Çin',
      certificates: ['CE', 'REACH'],
      moq: '100 set',
      leadTime: '5-7 hafta',
      incoterm: 'FOB Shanghai',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400',
      specs: ['El yapımı cam', 'Yükseklik: 15-25cm', '3 farklı boyut']
    },
    {
      id: 4,
      sku: 'MB-OF120',
      name: 'Ofis Masa Takımı 3 Parça',
      category: 'mobilya',
      shortDesc: 'Modern tasarım ofis masası ve sandalye seti',
      origin: 'Türkiye',
      certificates: ['CE', 'FSC'],
      moq: '50 takım',
      leadTime: '4-5 hafta',
      incoterm: 'FOB İstanbul',
      image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=400',
      specs: ['MDF malzeme', 'Ergonomik tasarım', 'Kolay montaj']
    },
    {
      id: 5,
      sku: 'IS-BR250',
      name: 'İnşaat Briket Seti 250 Adet',
      category: 'insaat',
      shortDesc: 'Yüksek dayanıklı yapı briketleri',
      origin: 'Türkiye',
      certificates: ['CE', 'TSE'],
      moq: '1000 adet',
      leadTime: '3-4 hafta',
      incoterm: 'EXW Ankara',
      image: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=400',
      specs: ['Yüksek dayanım', '20x10x5 cm', 'Çevre dostu']
    },
    {
      id: 6,
      sku: 'EM-BL1200',
      name: 'Smoothie Blender 1200W',
      category: 'ev-mutfak',
      shortDesc: 'Yüksek performanslı smoothie ve shake blender\'ı',
      origin: 'Çin',
      certificates: ['CE', 'RoHS'],
      moq: '100 adet',
      leadTime: '6-8 hafta',
      incoterm: 'FOB Ningbo',
      image: 'https://images.pexels.com/photos/4226796/pexels-photo-4226796.jpeg?auto=compress&cs=tinysrgb&w=400',
      specs: ['1200W motor', 'Tritan plastik sürahi', '6 bıçaklı sistem']
    }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
              Ürün Kataloğu
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 mb-8">
              Avrupa standartlarında kaliteli ürünler
            </p>
            <p className="text-lg text-blue-100 max-w-3xl">
              Geniş ürün portföyümüzden ihtiyacınıza uygun çözümleri keşfedin. 
              Tüm ürünlerimiz gerekli sertifikalarla birlikte sunulmaktadır.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Ürün ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>

            {/* View Mode */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg ${
                  viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg ${
                  viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid/List */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="mb-6">
            <p className="text-gray-600">
              {filteredProducts.length} ürün bulundu
            </p>
          </div>

          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
                >
                  <div className="relative h-48">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <span className="bg-blue-600 text-white px-2 py-1 rounded text-sm font-medium">
                        {product.sku}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {product.shortDesc}
                    </p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center space-x-2">
                        <Globe className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">Menşe: {product.origin}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Award className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          Sertifikalar: {product.certificates.join(', ')}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <ShoppingCart className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">MOQ: {product.moq}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-blue-600 font-medium">
                        {product.incoterm}
                      </span>
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                        Detay
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6"
                >
                  <div className="flex flex-col lg:flex-row gap-6">
                    <div className="relative w-full lg:w-48 h-48 flex-shrink-0">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover rounded-lg"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                            {product.name}
                          </h3>
                          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                            {product.sku}
                          </span>
                        </div>
                        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                          Detay
                        </button>
                      </div>
                      
                      <p className="text-gray-600 mb-4">
                        {product.shortDesc}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Globe className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">Menşe: {product.origin}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Award className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">
                              Sertifikalar: {product.certificates.join(', ')}
                            </span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <ShoppingCart className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">MOQ: {product.moq}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <FileText className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">Teslim: {product.leadTime}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {product.specs.map((spec, specIndex) => (
                          <span
                            key={specIndex}
                            className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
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
              Aradığınız Ürünü Bulamadınız mı?
            </h2>
            <p className="text-xl mb-10 max-w-3xl mx-auto text-blue-100">
              Geniş tedarikçi ağımız sayesinde ihtiyacınız olan her ürünü bulabiliriz. 
              Özel talepleriniz için bizimle iletişime geçin.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-yellow-500 text-black px-8 py-4 rounded-lg font-semibold hover:bg-yellow-400 transition-all transform hover:scale-105">
                Özel Teklif İste
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-all">
                Katalog İndir
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}