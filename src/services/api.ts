import type { Product } from '../types';

const API_URL = 'https://world.openfoodfacts.org/api/v2/product';

interface ProductResponse {
  status: number;
  product?: { product_name?: string; categories?: string };
}

// Barkod numarasından ürün bilgisi getirir (Open Food Facts)
export async function fetchProduct(barcode: string): Promise<Product> {
  const response = await fetch(`${API_URL}/${barcode}.json?fields=product_name,categories`);
  if (!response.ok && response.status !== 404) throw new Error('Sunucuya ulaşılamadı.');
  const data = (await response.json()) as ProductResponse;
  if (data.status !== 1 || !data.product?.product_name) throw new Error('Bu barkoda ait ürün bulunamadı.');
  return {
    name: data.product.product_name,
    category: data.product.categories?.split(',')[0]?.trim() ?? '',
  };
}
