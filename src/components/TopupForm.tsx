import React, { useState, useCallback } from 'react';
import type { PulsaProduct } from '../types';
import ProductList from './ProductList'; // Asumsi komponen ini sudah dibuat

const mockProducts: PulsaProduct[] = [
    // Contoh data dummy
    { id: 1, provider: 'Telkomsel', nominal: 10000, price: 11000 },
    { id: 2, provider: 'Telkomsel', nominal: 20000, price: 21000 },
    { id: 3, provider: 'Byu', nominal: 10000, price: 11000 },
    { id: 4, provider: 'Byu', nominal: 20000, price: 21000 },
    { id: 5, provider: 'XL', nominal: 10000, price: 11000 },
    { id: 6, provider: 'XL', nominal: 20000, price: 21000 },
    { id: 7, provider: 'Indosat', nominal: 10000, price: 11000 },
    { id: 8, provider: 'Indosat', nominal: 20000, price: 21000 },
    { id: 9, provider: 'Tri', nominal: 10000, price: 11000 },
    { id: 10, provider: 'Tri', nominal: 20000, price: 21000 },
    { id: 11, provider: 'Smartfren', nominal: 10000, price: 11000 },
    { id: 12, provider: 'Smartfren', nominal: 20000, price: 21000 },
    { id: 13, provider: 'Axis', nominal: 10000, price: 11000 },
    { id: 14, provider: 'Axis', nominal: 20000, price: 21000 },
    // ... produk lainnya
];

const TopupForm: React.FC = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<PulsaProduct | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleTopup = useCallback(async () => {
    if (!phoneNumber || !selectedProduct) {
      alert('Mohon lengkapi nomor telepon dan pilih nominal pulsa.');
      return;
    }

    setIsLoading(true);
    // TODO: Panggil API backend untuk memproses topup
    console.log(`Topup ${selectedProduct.nominal} ke nomor ${phoneNumber}`);

    try {
      // Simulasi panggilan API
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('Topup berhasil diproses!');
    } catch (error) {
      console.error(error);
      alert('Topup gagal. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  }, [phoneNumber, selectedProduct]);

  // Fungsi untuk mendeteksi provider (sederhana)
  const getProvider = (num: string) => {
    if (num.startsWith('0812') || num.startsWith('0813') || num.startsWith('0821') || num.startsWith('0822') || num.startsWith('0823') || num.startsWith('0852') || num.startsWith('0853')) return 'Telkomsel';
    if (num.startsWith('0851')) return 'Byu';
    if (num.startsWith('0817') || num.startsWith('0818') || num.startsWith('0819') || num.startsWith('0859') || num.startsWith('0877') || num.startsWith('0878')) return 'XL';
    if (num.startsWith('0832') || num.startsWith('0833') || num.startsWith('0838')) return 'Axis';
    if (num.startsWith('0856') || num.startsWith('0857') || num.startsWith('0858') || num.startsWith('0815') || num.startsWith('0816')) return 'Indosat';
    if (num.startsWith('0895') || num.startsWith('0896') || num.startsWith('0897') || num.startsWith('0898') || num.startsWith('0899')) return 'Tri';
    if (num.startsWith('0881') || num.startsWith('0882') || num.startsWith('0883') || num.startsWith('0884') || num.startsWith('0885') || num.startsWith('0886') || num.startsWith('0887') || num.startsWith('0888') || num.startsWith('0889')) return 'Smartfren';    
    // ... logika deteksi provider yang lebih lengkap
    return 'Unknown';
  };

  const provider = getProvider(phoneNumber);

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Isi Pulsa Cepat 🚀</h2>

      {/* Input Nomor Telepon */}
      <div className="mb-4">
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Nomor Telepon</label>
        <input
          type="tel"
          id="phone"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-lg"
          placeholder="Cth: 081234567890"
          maxLength={14}
        />
        <p className="mt-1 text-sm text-gray-500">Provider terdeteksi: <span className="font-semibold">{provider}</span></p>
      </div>

      {/* Pemilihan Nominal Pulsa */}
      <ProductList
        products={mockProducts.filter(p => p.provider === provider)} // Filter berdasarkan provider
        selectedProduct={selectedProduct}
        onSelectProduct={setSelectedProduct}
      />

      {/* Tombol Topup */}
      <button
        onClick={handleTopup}
        disabled={isLoading || !selectedProduct || phoneNumber.length < 10}
        className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-black transition duration-150 ${
          isLoading || !selectedProduct || phoneNumber.length < 10
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
        }`}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">...</svg>
            Memproses...
          </>
        ) : (
          `Bayar Rp ${selectedProduct?.price.toLocaleString('id-ID') || '...'} | Lanjut Topup`
        )}
      </button>
    </div>
  );
};

export default TopupForm;