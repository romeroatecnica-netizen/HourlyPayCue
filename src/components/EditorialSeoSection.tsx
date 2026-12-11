import React, { useState } from 'react';
import { ChevronDown, ExternalLink, ShieldAlert } from 'lucide-react';
import { TranslationBundle } from '../i18n/translations';

interface EditorialSeoSectionProps {
  t: TranslationBundle;
}

export const EditorialSeoSection: React.FC<EditorialSeoSectionProps> = ({ t }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="mt-12 space-y-10">
      {/* Contextual Affiliate Recommendations (bastelar-21) - hidden when printing */}
      <section className="no-print bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5">
          <h2 className="text-lg font-bold text-slate-900">{t.affiliate.title}</h2>
          <p className="text-xs text-slate-500 max-w-xl">{t.affiliate.disclosure}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.affiliate.items.map((item) => {
            const href = `https://www.amazon.es/s?k=${encodeURIComponent(item.query)}&tag=bastelar-21`;
            return (
              <a
                key={item.query}
                href={href}
                target="_blank"
                rel="sponsored nofollow noopener"
                className="group flex flex-col justify-between p-4 rounded-lg border border-slate-200 bg-[#F8FAFC] hover:border-[#1E40AF] hover:bg-white transition-colors"
              >
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 group-hover:text-[#1E40AF] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.subtitle}</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#1E40AF]">
                  <span>Amazon</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </span>
              </a>
            );
          })}
        </div>
      </section>

      {/* Editorial SEO Guide */}
      <article id="guide" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-8 print-clean-card">
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {t.editorial.section1Title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-2">
                {t.editorial.section1Sub1}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.editorial.section1Body1}</p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-2">
                {t.editorial.section1Sub2}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.editorial.section1Body2}</p>
            </div>
          </div>
        </section>

        <div className="border-t border-slate-200" />

        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {t.editorial.section2Title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-2">
                {t.editorial.section2Sub1}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.editorial.section2Body1}</p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-2">
                {t.editorial.section2Sub2}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.editorial.section2Body2}</p>
            </div>
          </div>
        </section>

        <div className="border-t border-slate-200" />

        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {t.editorial.section3Title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-2">
                {t.editorial.section3Sub1}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.editorial.section3Body1}</p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-2">
                {t.editorial.section3Sub2}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.editorial.section3Body2}</p>
            </div>
          </div>
        </section>
      </article>

      {/* Interactive FAQ Accordion */}
      <section id="faq" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 print-clean-card">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-5">
          {t.editorial.faqTitle}
        </h2>
        <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
          {t.editorial.faqs.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.q} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-start text-sm sm:text-base font-semibold text-slate-900 hover:text-[#1E40AF] transition-colors cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{item.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Transparent Educational & Privacy Disclaimer */}
      <footer className="bg-white border border-slate-200 rounded-xl p-6 print-clean-card">
        <div className="flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-2">
            <p className="text-xs text-slate-600 leading-relaxed">{t.editorial.disclaimer}</p>
            <p className="text-xs text-slate-500">
              HourlyPayCue · Canonical URL:{' '}
              <a
                href="https://bastelar.com/us/hourlypaycue/"
                className="text-[#1E40AF] hover:underline"
              >
                https://bastelar.com/us/hourlypaycue/
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
