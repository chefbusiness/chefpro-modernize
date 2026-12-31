// Las tres fichas Excel permiten volver a solicitar el enlace al final de la página.
export function kitRecoveryPath(landing: string) {
  return /^\/(?:pack-appcc|kit-escandallos|kit-gestion-personal)$/.test(landing)
    ? landing + '#recuperar-acceso'
    : landing;
}
