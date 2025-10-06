// src/components/Partners.tsx
import { useEffect, useState } from 'react';
import { getPartners } from '../lib/api';

type Partner = {
  id: string;
  name: string;
  logo_url: string | null;
  website_url: string | null;
  order_index: number | null;
  is_active: boolean | null;
};

const FALLBACK: Partner[] = [
  { id: '1', name: 'Interpretable AI', logo_url: '/logos/interpretable.svg', website_url: '#', order_index: 1, is_active: true },
  { id: '2', name: 'DANIAM',           logo_url: '/logos/daniam.svg',        website_url: '#', order_index: 2, is_active: true },
  { id: '3', name: 'HUMANIZE',         logo_url: '/logos/humanize.svg',      website_url: '#', order_index: 3, is_active: true },
  { id: '4', name: 'WORLD BANK GROUP', logo_url: '/logos/wbg.svg',           website_url: '#', order_index: 4, is_active: true },
  { id: '5', name: 'Grant Thornton',   logo_url: '/logos/grant-thornton.svg',website_url: '#', order_index: 5, is_active: true },
];

export default function Partners() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const rows: Partner[] = await getPartners();
        setPartners(rows);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <section id="partners" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        {/* Левая колонка */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Strategic global technology
            <br className="hidden sm:block" />
            {' '}partnerships
          </h2>
          <p className="mt-6 text-lg text-gray-600 max-w-xl">
            Collaborating with innovative tech leaders to drive intelligent solutions
            across international markets
          </p>
        </div>

        {/* Правая колонка — сетка логотипов */}
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(loading ? Array.from({ length: 5 }) : partners).map((p, i) => (
              <a
                key={loading ? i : p.id}
                href={loading ? '#' : p.website_url ?? '#'}
                target={p?.website_url ? '_blank' : undefined}
                rel={p?.website_url ? 'noopener noreferrer' : undefined}
                className="rounded-2xl bg-gray-100 hover:bg-gray-200 transition-colors shadow-sm h-24 sm:h-28 flex items-center justify-center px-6"
                aria-label={loading ? 'Loading partner' : p.name}
              >
                {loading ? (
                  <div className="h-8 w-40 bg-gray-200 rounded animate-pulse" />
                ) : p.logo_url ? (
                  <img
                    src={p.logo_url}
                    alt={p.name}
                    className="max-h-10 sm:max-h-12 w-auto object-contain"
                    loading="lazy"
                  />
                ) : (
                  <span className="text-gray-700 font-medium">{p.name}</span>
                )}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
