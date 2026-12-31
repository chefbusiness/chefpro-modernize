import ProductAccessGate from '@/components/shared/ProductAccessGate';

export default function KitEscandallosAccessGate() {
  return (
    <ProductAccessGate
      productId="kit-escandallos"
      storageKey="kit-escandallos-jwt"
      dashboardPath="/kit-escandallos-library"
      landingPath="/kit-escandallos"
      productLabel="Kit de Escandallos"
    />
  );
}
