import React from 'react';
import type { PulsaProduct } from '../types';

interface ProductListProps {
  products: PulsaProduct[];
  selectedProduct: PulsaProduct | null;
  onSelectProduct: (product: PulsaProduct) => void;
}

const ProductList: React.FC<ProductListProps> = ({ products, selectedProduct, onSelectProduct }) => {
  return (
    <div className="mb-6">
      <h3 className="text-xl font-semibold mb-3 text-gray-800">Pilih Nominal Pulsa</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {products.length === 0 ? (
          <p className="col-span-full text-center text-gray-500">Masukkan nomor telepon yang valid untuk melihat produk.</p>
        ) : (
          products.map((product) => (
            <div
              key={product.id}
              onClick={() => onSelectProduct(product)}
              className={`
                p-4 border-2 rounded-lg cursor-pointer transition duration-200
                ${selectedProduct?.id === product.id
                  ? 'border-blue-600 bg-blue-50 shadow-md transform scale-[1.02]'
                  : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                }
              `}
            >
              <p className="text-lg font-bold text-gray-800">Rp {product.nominal.toLocaleString('id-ID')}</p>
              <p className="text-sm text-gray-600 mt-1">Harga: Rp {product.price.toLocaleString('id-ID')}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProductList;