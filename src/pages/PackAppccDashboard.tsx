import { KIT_ITEMS, kitCounts, kitCopyrightYear } from '../data/kit-items';
import { Helmet } from 'react-helmet-async';
import {
  Download, Loader2, Globe, FileSpreadsheet, ArrowLeft,
  Thermometer, SprayCan, ClipboardCheck, Truck, Bug,
  AlertTriangle, Droplets, ShieldCheck, UserCheck, GraduationCap,
  Flame, Snowflake, Fish, Gauge,
} from 'lucide-react';
import { useKitFiles } from '../hooks/useKitFiles';
import SaasDiscoveryBanner from '@/components/shared/SaasDiscoveryBanner';
import ProductChangelog, { ProductVersionBadge } from '@/components/shared/ProductChangelog';
import LogoBadge from '@/components/shared/LogoBadge';
import WhatsAppProductSupport from '@/components/shared/WhatsAppProductSupport';

// ── Template metadata ────────────────────────────────────────────
const id = 'pack-appcc';
const icons = {
  'temp-diario': Thermometer,
  'temp-recepcion': Thermometer,
  'plan-limpieza': SprayCan,
  'registro-limpieza': SprayCan,
  'recepcion': ClipboardCheck,
  'trazabilidad': Truck,
  'plagas': Bug,
  'alergenos': AlertTriangle,
  'aceite': Droplets,
  'agua': Droplets,
  'acciones': ClipboardCheck,
  'haccp': ShieldCheck,
  'higiene': UserCheck,
  'fichas-alergenos': AlertTriangle,
  'guia-inspeccion': ShieldCheck,
  'coccion': Flame,
  'enfriamiento': Snowflake,
  'anisakis': Fish,
  'termometros': Gauge,
  'bonus-formacion': GraduationCap,
  'bonus-protocolo': AlertTriangle,
  'guia-equivalencias': Globe,
};
const TEMPLATES = KIT_ITEMS[id];
const counts = kitCounts(id);

export default function PackAppccDashboard() {
  const { files, loading } = useKitFiles(id);

  return (
    <>
      <Helmet>
        <title>Pack de Plantillas APPCC — Dashboard | AI Chef Pro</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen bg-[#0a0a0a]">
        <SaasDiscoveryBanner />
        {/* ── Top bar ────────────────────────────────────────── */}
        <header className="sticky top-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-sm border-b border-white/10">
          <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
            <a href="/pack-appcc" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm">
              <ArrowLeft className="w-4 h-4" />
              Pack APPCC
            </a>
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-[#FFD700]" />
              <span className="text-white font-bold text-sm">Tu Dashboard</span>
            </div>
            <a href="https://aichef.pro" className="text-gray-500 hover:text-[#FFD700] text-sm transition-colors">
              aichef.pro
            </a>
          </div>
        </header>

        {/* ── Hero ───────────────────────────────────────────── */}
        <section className="py-12 md:py-16 px-4 text-center">
          <LogoBadge />
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3 mt-4">
            Pack de Plantillas <span className="text-[#FFD700]">APPCC</span>
          </h1>
          <div className="mb-3">
            <ProductVersionBadge productId="pack-appcc" />
          </div>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
            Tus {counts.main} registros de seguridad alimentaria + {counts.bonus} bonus, listos para descargar.
            Acceso de por vida — incluye futuras actualizaciones.
          </p>
        </section>

        {/* ── Downloads grid ────────────────────────────────── */}
        <section className="pb-16 px-4">
          <div className="max-w-5xl mx-auto">
            <p className="text-[#FFD700] text-sm font-bold uppercase tracking-wider mb-6">
              {counts.main} Registros + {counts.bonus} Bonus · Descarga Directa
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {TEMPLATES.map((tpl, i) => {
                const Icon = icons[tpl.key];
                const url = files[tpl.key];
                const isPrimary = i === 0;

                return (
                  <div
                    key={tpl.key}
                    className={`rounded-xl p-5 transition-all ${
                      isPrimary
                        ? 'bg-white/5 border-2 border-[#FFD700]/50'
                        : 'bg-white/5 border border-white/10 hover:border-[#FFD700]/30'
                    }`}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-[#FFD700]/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-[#FFD700]" />
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-sm leading-tight">{tpl.title}</h3>
                        <p className="text-gray-500 text-xs mt-0.5">.{tpl.format}</p>
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">{tpl.desc}</p>

                    {loading ? (
                      <Loader2 className="w-5 h-5 text-gray-500 animate-spin" />
                    ) : url ? (
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                          isPrimary
                            ? 'bg-[#FFD700] text-black hover:bg-[#FFD700]/90'
                            : 'border border-[#FFD700]/50 text-[#FFD700] hover:bg-[#FFD700]/10'
                        }`}
                      >
                        <Download className="w-4 h-4" />
                        Descargar
                      </a>
                    ) : (
                      <button type="button" className="text-[#FFD700] text-sm" onClick={() => window.location.reload()}>Reintentar</button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* ── Compatibility banner ────────────────────────── */}
            <div className="mt-8 bg-white/5 border border-white/10 rounded-xl p-6 text-center">
              <p className="text-white font-semibold mb-1">
                Plantillas de Excel para imprimir en A4 y guía de equivalencias en Word
              </p>
              <p className="text-gray-400 text-sm">
                Conserva tus registros anteriores. Trabaja sobre una copia y revisa los desplegables y las alertas si importas las hojas en otra aplicación.
              </p>
            </div>
          </div>
        </section>

        <ProductChangelog productId="pack-appcc" />
        {/* ── Cross-sell banners ──────────────────────────────── */}
        <section className="py-10 px-4 border-t border-white/10">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <p className="text-gray-400 text-sm mb-3">
              Completa tu toolkit de gestión hostelera
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/kit-escandallos"
                className="inline-block px-6 py-3 border border-[#FFD700]/50 text-[#FFD700] font-bold rounded-xl hover:bg-[#FFD700]/10 transition-all text-sm"
              >
                Ver Kit de Escandallos Pro — €12
              </a>
              <a
                href="/pro-prompts-ebook"
                className="inline-block px-6 py-3 border border-[#FFD700]/50 text-[#FFD700] font-bold rounded-xl hover:bg-[#FFD700]/10 transition-all text-sm"
              >
                Ver Pro Prompts eBook — €9
              </a>
            </div>
          </div>
        </section>

        {/* ── Footer ───────────────────────────────────────── */}
        <footer className="py-8 px-4 border-t border-white/10">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-gray-500 text-sm mb-2">
              © {kitCopyrightYear()} AI Chef Pro · Pack de Plantillas APPCC · Todos los derechos reservados
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 text-sm">
              <a href="https://aichef.pro" className="text-gray-500 hover:text-[#FFD700] transition-colors">aichef.pro</a>
              <span className="text-gray-700 hidden md:inline">·</span>
              <a href="mailto:info@aichef.pro" className="text-gray-500 hover:text-[#FFD700] transition-colors">Contacto</a>
            </div>
          </div>
        </footer>
        <WhatsAppProductSupport />
      </div>
    </>
  );
}
