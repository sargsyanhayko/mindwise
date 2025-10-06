import { useEffect, useMemo, useState } from 'react';
import { ChevronRight, FileText } from 'lucide-react';
import { getProducts } from '../lib/api';

type Product = {
  id: string;
  title: string;
  description: string;
  image_url: string | null;   // '/uploads/xxx.svg' ИЛИ полный URL
  category: string | null;
  order_index: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

// Иконки по дефолту (лежат в /public)
const iconSrcByTitle: Record<string, string> = {
  'Tax AI':        '/heroicons-solid_receipt-tax.svg',
  'Customs AI':    '/healthicons_officer.svg',
  'Banking AI':    '/mdi_bank.svg',
  'Compliance AI': '/mdi_file-document-check.svg',
};

// Плейсхолдеры (лежат в /public)
const PLACEHOLDERS = [
  '/Placeholder%20Image.svg',
  '/Placeholder%202Image.svg',
  '/Placeholder%203Image.svg',
  '/Placeholder%204Image.svg',
] as const;

const PRIMARY_TITLES = ['Tax AI', 'Customs AI', 'Banking AI', 'Compliance AI'] as const;

const FALLBACK: Product[] = [
  { id: 'f1', title: 'Tax AI',        description: 'Simplifies and automates tax data analysis...', image_url: null, category: 'Tax AI', order_index: 1, is_active: true, created_at: '', updated_at: '' },
  { id: 'f2', title: 'Customs AI',    description: 'Optimizes trade and customs operations...',     image_url: null, category: null,      order_index: 2, is_active: true, created_at: '', updated_at: '' },
  { id: 'f3', title: 'Banking AI',    description: 'Provides tools for fraud detection...',         image_url: null, category: null,      order_index: 3, is_active: true, created_at: '', updated_at: '' },
  { id: 'f4', title: 'Compliance AI', description: 'Automates monitoring & reporting...',           image_url: null, category: null,      order_index: 4, is_active: true, created_at: '', updated_at: '' },
];

/** === ВСПОМОГАТЕЛЬНОЕ === */
// резолв локальных путей + cache bust
const resolveSrc = (src?: string | null, bust?: string) => {
  if (!src) return '';
  if (/^https?:\/\//i.test(src)) return src; // внешний URL как есть

  const base = (import.meta as any)?.env?.BASE_URL || '/';
  const b = String(base).replace(/\/+$/, '');
  const s = String(src).replace(/^\/+/, '');
  const url = `${b}/${s}`;
  return bust ? `${url}${url.includes('?') ? '&' : '?'}v=${encodeURIComponent(bust)}` : url;
};

const isSvg = (src?: string | null) => !!src && /\.svg($|\?)/i.test(src);

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = (await getProducts(true)) as Product[];
        setProducts(Array.isArray(data) && data.length ? data : FALLBACK);
      } catch (e) {
        console.error('Error fetching products:', e);
        setProducts(FALLBACK);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Верхние 4 карточки — ровно по названиям
  const primary = useMemo(() => {
    const norm = (s?: string) => (s ?? '').trim().toLowerCase();
    const map = new Map(products.map(p => [norm(p.title), p]));
    const picked = (PRIMARY_TITLES as readonly string[])
      .map(t => map.get(norm(t)))
      .filter(Boolean) as Product[];
    return picked.sort((a, b) => (a.order_index ?? 0) - (b.order_index ?? 0));
  }, [products]);

  const primaryIds = useMemo(() => new Set(primary.map(p => p.id)), [primary]);

  // Data Augmentation — всё, что не попало в primary и category содержит 'data augmentation'
  const dataAugmentationProducts = useMemo(() => {
    const hasDA = (p: Product) => /data\s*augmentation/.test((p.category ?? '').toLowerCase());
    return products
      .filter(p => !primaryIds.has(p.id) && hasDA(p))
      .sort((a, b) => (a.order_index ?? 0) - (b.order_index ?? 0));
  }, [products, primaryIds]);

  if (loading) {
    return (
      <section id="products" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-pulse">Loading products...</div>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Our Products */}
      <section id="products" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Our Products</h2>
            <p className="text-sm text-gray-600 mb-3 tracking-wide">
              Intelligent technologies that transform complex workflows — all powered by Project-O.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {primary.map((p) => {
              // сначала берём image_url из БД; если нет — фиксированная иконка по названию
              const raw = p.image_url ?? iconSrcByTitle[p.title];
              const src = resolveSrc(raw, p.updated_at);
              return (
                <article key={p.id} className="rounded-xl border border-gray-200 bg-white p-6 hover:shadow-md transition-shadow">
                  <div className="inline-flex items-center justify-center rounded-lg bg-gray-900 w-10 h-10 mb-4 overflow-hidden">
                    {raw ? (
                      <img
                        src={src}
                        alt={p.title}
                        width={24}
                        height={24}
                        className={`object-contain ${isSvg(raw) ? '' : ''} invert`}
                        onError={(e) => {
                          // если картинка не прогрузилась — жёсткий откат на системную
                          const fallback = iconSrcByTitle[p.title] ?? PLACEHOLDERS[0];
                          (e.currentTarget as HTMLImageElement).src = resolveSrc(fallback, p.updated_at);
                          e.currentTarget.className = 'object-contain invert';
                        }}
                      />
                    ) : (
                      <FileText className="w-6 h-6 text-white" aria-hidden />
                    )}
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 mb-2 leading-snug">{p.title}</h3>
                  <p className="text-sm text-gray-600 mb-5 line-clamp-5">{p.description}</p>
                  <div className="flex items-center gap-3">
                    <a href="#book-demo" className="inline-flex items-center justify-center h-9 px-4 rounded-md border border-gray-300 text-sm font-medium text-gray-900 hover:bg-gray-50">Book demo</a>
                    <a href="#learn-more" className="inline-flex items-center gap-1 h-9 px-3 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100">
                      Learn more <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Data Augmentation Suite */}
      <section id="data-suite" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Data Augmentation Suite</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">Expand your AI capabilities with our advanced data processing modules</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {dataAugmentationProducts.map((product, i) => {
              const raw = product.image_url || PLACEHOLDERS[i % PLACEHOLDERS.length];
              const src = resolveSrc(raw, product.updated_at);
              const cls = isSvg(raw) ? 'w-full h-full object-contain' : 'w-full h-full object-cover';

              return (
                <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <div className="aspect-video bg-gray-200">
                    <img
                      src={src}
                      alt={product.title}
                      className={cls}
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = resolveSrc(PLACEHOLDERS[i % PLACEHOLDERS.length], product.updated_at);
                        e.currentTarget.className = 'w-full h-full object-contain';
                      }}
                    />
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{product.title}</h3>
                    <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>
                    <button className="bg-gray-200 text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors">Book a Demo</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
