import { Helmet } from 'react-helmet-async';
import { kitCopyrightYear } from '../data/kit-items';
import HeroSection from '@/components/kit-gestion-personal/HeroSection';
import ContentGrid from '@/components/kit-gestion-personal/ContentGrid';
import WhySection from '@/components/kit-gestion-personal/WhySection';
import AuthorSection from '@/components/kit-gestion-personal/AuthorSection';
import BonusSection from '@/components/kit-gestion-personal/BonusSection';
import BuyBox from '@/components/kit-gestion-personal/BuyBox';
import GuaranteeSection from '@/components/kit-gestion-personal/GuaranteeSection';
import FaqAccordion from '@/components/kit-gestion-personal/FaqAccordion';
import CtaFinal from '@/components/kit-gestion-personal/CtaFinal';
import TestimonialsMarquee from '@/components/shared/TestimonialsMarquee';
import { gestionPersonalTestimonials } from '@/data/testimonials-gestion-personal';
import FreeToolsSection from '@/components/ebook/FreeToolsSection';
import TryPlatformBanner from '@/components/ebook/TryPlatformBanner';
import StickyBar from '@/components/kit-gestion-personal/StickyBar';
import AlreadyBought from '@/components/ebook/AlreadyBought';
import CompatibleAppsMarquee from '@/components/shared/CompatibleAppsMarquee';
import WorldwideBanner from '@/components/shared/WorldwideBanner';
import SaasDiscoveryBanner from '@/components/shared/SaasDiscoveryBanner';
import WhatsAppProductSupport from '@/components/shared/WhatsAppProductSupport';

export default function KitGestionPersonal() {
  return (
    <>
      <Helmet>
        <title>Kit Gestion de Personal y Turnos — Plantillas Excel para Hosteleria | AI Chef Pro</title>
        <meta name="description" content="9 plantillas Excel con formulas automaticas para gestionar turnos, horas extra, coste laboral, onboarding, vacaciones y evaluacion de equipo en hosteleria. Solo 14 EUR." />
        <meta name="robots" content="index, follow" />
        <meta name="keywords" content="gestion personal restaurante, cuadrante turnos hosteleria, control horario restaurante, coste laboral hosteleria, plantilla turnos excel, onboarding empleado restaurante, evaluacion desempeno hosteleria, vacaciones restaurante, AI Chef Pro" />
        <link rel="canonical" href="https://aichef.pro/kit-gestion-personal" />
        <meta property="og:title" content="Kit Gestion de Personal y Turnos — Plantillas Excel para Hosteleria" />
        <meta property="og:description" content="9 plantillas Excel: cuadrante turnos, horas extra, coste laboral, onboarding, vacaciones, evaluacion. 14 EUR." />
        <meta property="og:url" content="https://aichef.pro/kit-gestion-personal" />
        <meta property="og:type" content="product" />
        <meta property="og:site_name" content="AI Chef Pro" />
        <meta property="og:locale" content="es_ES" />
        <meta property="og:image" content="https://aichef.pro/og-kit-gestion-personal.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Kit Gestion de Personal y Turnos — Plantillas para Hosteleria" />
        <meta name="twitter:description" content="Plantillas Excel profesionales para gestionar personal en hosteleria. 14 EUR." />

        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          "name": "Kit Gestion de Personal y Turnos — Plantillas Excel para Hosteleria",
          "description": "9 plantillas Excel con formulas automaticas para gestionar turnos, horas extra, coste laboral, onboarding, vacaciones y evaluacion de equipo en hosteleria.",
          "image": "https://aichef.pro/og-kit-gestion-personal.jpg",
          "brand": { "@type": "Brand", "name": "AI Chef Pro" },
          "offers": {
            "@type": "Offer",
            "url": "https://aichef.pro/kit-gestion-personal",
            "priceCurrency": "EUR",
            "price": "14.00",
            "availability": "https://schema.org/InStock",
            "seller": { "@type": "Organization", "name": "AI Chef Pro", "url": "https://aichef.pro" }
          },
          "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "8", "bestRating": "5", "worstRating": "1" },
          "review": [
            { "@type": "Review", "author": { "@type": "Person", "name": "David Ruiz" }, "reviewRating": { "@type": "Rating", "ratingValue": "5" }, "reviewBody": "El cuadrante de turnos me ha cambiado la vida. Las alertas de 12 h de descanso entre jornadas y de las horas que tiene contratadas cada uno me avisan automáticamente." },
            { "@type": "Review", "author": { "@type": "Person", "name": "Carmen Delgado" }, "reviewRating": { "@type": "Rating", "ratingValue": "5" }, "reviewBody": "La plantilla de onboarding es brutal. El tiempo de incorporación bajó de 2 semanas a 4 días en todas las unidades." },
            { "@type": "Review", "author": { "@type": "Person", "name": "Marta Jiménez" }, "reviewRating": { "@type": "Rating", "ratingValue": "5" }, "reviewBody": "Lo recomiendo a todos mis clientes. Las plantillas cumplen con la normativa vigente: descansos, jornada máxima, vacaciones." }
          ]
        })}</script>

        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "¿Incluye registro horario digital?", "acceptedAnswer": { "@type": "Answer", "text": "No. El registro de jornada es obligatorio en España desde 2019 (RD-ley 8/2019, art. 34.9 ET) y no tenerlo es infracción grave: de 751 a 7.500 EUR por centro de trabajo (art. 7.5 LISOS). Este kit es para planificación de turnos, control de costes laborales, onboarding y gestión de equipo." }},
            { "@type": "Question", "name": "¿Las fórmulas calculan horas extra automáticamente?", "acceptedAnswer": { "@type": "Answer", "text": "Sí. La plantilla calcula automáticamente el coste de cada hora extra según el recargo de tu convenio colectivo, que es una celda editable (1,25x por defecto)." }},
            { "@type": "Question", "name": "¿En qué se diferencia del software de RRHH?", "acceptedAnswer": { "@type": "Answer", "text": "El software de RRHH cobra entre 30 y 60 EUR/mes. Este kit cuesta 14 EUR, pago único, sin suscripción." }},
            { "@type": "Question", "name": "¿Hay garantía de devolución?", "acceptedAnswer": { "@type": "Answer", "text": "30 días de garantía completa. 100% reembolso sin preguntas." }}
          ]
        })}</script>

        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "AI Chef Pro", "item": "https://aichef.pro" },
            { "@type": "ListItem", "position": 2, "name": "Kit Gestion de Personal y Turnos", "item": "https://aichef.pro/kit-gestion-personal" }
          ]
        })}</script>
      </Helmet>

      <div className="min-h-screen bg-[#0a0a0a]">
        <SaasDiscoveryBanner />
        <HeroSection />
        <CompatibleAppsMarquee variant="tareas" />
        <ContentGrid />
        <TestimonialsMarquee
          title={<>Lo Que Dicen los <span className="text-[#FFD700]">Profesionales</span></>}
          subtitle="Gerentes, directores de RRHH y propietarios que ya gestionan su equipo con estas plantillas"
          testimonials={gestionPersonalTestimonials}
        />
        <WhySection />
        <AuthorSection />
        <BonusSection />
        <FreeToolsSection />
        <BuyBox />
        <GuaranteeSection />
        <FaqAccordion />
        <CtaFinal />
        <WorldwideBanner />
        <TryPlatformBanner />

        <footer className="py-8 pb-24 md:pb-8 px-4 border-t border-white/10">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-gray-500 text-sm mb-2">© {kitCopyrightYear()} AI Chef Pro · Todos los derechos reservados</p>
            <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 text-sm">
              <a href="https://aichef.pro" className="text-gray-500 hover:text-[#FFD700] transition-colors">aichef.pro</a>
              <span className="text-gray-700 hidden md:inline">·</span>
              <a href="/kit-tareas" className="text-gray-500 hover:text-[#FFD700] transition-colors">Kit Tareas Restaurante</a>
              <span className="text-gray-700 hidden md:inline">·</span>
              <a href="/kit-escandallos" className="text-gray-500 hover:text-[#FFD700] transition-colors">Kit Escandallos</a>
              <span className="text-gray-700 hidden md:inline">·</span>
              <a href="/pack-appcc" className="text-gray-500 hover:text-[#FFD700] transition-colors">Pack APPCC</a>
              <span className="text-gray-700 hidden md:inline">·</span>
              <a href="/pro-prompts-ebook" className="text-gray-500 hover:text-[#FFD700] transition-colors">Pro Prompts eBook</a>
              <span className="text-gray-700 hidden md:inline">·</span>
              <a href="mailto:info@aichef.pro" className="text-gray-500 hover:text-[#FFD700] transition-colors">Contacto</a>
            </div>
            <AlreadyBought product="kit-gestion-personal" label="¿Ya compraste el Kit de Gestion de Personal? Vuelve a entrar al dashboard" />
          </div>
        </footer>
        <WhatsAppProductSupport />
        <StickyBar />
      </div>
    </>
  );
}
