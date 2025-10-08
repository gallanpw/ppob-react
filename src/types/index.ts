export interface PulsaProduct {
    id: number;
    provider: 'Telkomsel' | 'Byu' | 'Indosat' | 'XL' | 'Tri' | 'Smartfren' | 'Axis';
    nominal: number; // Nilai pulsa, misal 10000
    price: number; // Harga jual
}

export type TransactionStatus = 'pending' | 'success' | 'failed';

export interface Transaction {
    id: string;
    phoneNumber: string;
    product: PulsaProduct;
    status: TransactionStatus;
    timestamp: Date;
}