// ============================================
// COMISIONES DE SOMOSBIGO
// ============================================

/**
 * Tarifa de servicio que paga el cliente (se suma al realPrice para formar el paidPrice)
 * Esta tarifa siempre es igual, independientemente de si el keeper tiene MP vinculado o no
 */
export const SERVICE_FEE_RATE = 0.125; // 12.5%

/**
 * Comisión al cuidador cuando SomosBigo cobra todo (keeper sin MP vinculado)
 * Se descuenta del monto que transferimos al keeper
 */
export const KEEPER_COMMISSION_RATE_STANDARD = 0.125; // 12.5%

/**
 * Comisión al cuidador cuando tiene MP vinculado (marketplace)
 * Reducida como beneficio por vincular su cuenta de MP
 */
export const KEEPER_COMMISSION_RATE_MARKETPLACE = 0.0625; // 6.25%

// Alias para mantener compatibilidad con código existente
export const SOMOSBIGO_COMMISSION_RATE = SERVICE_FEE_RATE;

// ============================================
// CONSTANTES EN PORCENTAJE (para mostrar en UI)
// ============================================

/** Tarifa de servicio en porcentaje (12.5) */
export const SERVICE_FEE_PERCENTAGE = SERVICE_FEE_RATE * 100;

/** Comisión standard al keeper en porcentaje (12.5) */
export const KEEPER_COMMISSION_PERCENTAGE_STANDARD =
  KEEPER_COMMISSION_RATE_STANDARD * 100;

/** Comisión marketplace al keeper en porcentaje (6.25) */
export const KEEPER_COMMISSION_PERCENTAGE_MARKETPLACE =
  KEEPER_COMMISSION_RATE_MARKETPLACE * 100;

/** Ahorro por tener MP vinculado (diferencia entre standard y marketplace) */
export const KEEPER_SAVINGS_RATE_MARKETPLACE =
  KEEPER_COMMISSION_RATE_STANDARD - KEEPER_COMMISSION_RATE_MARKETPLACE; // 6.25%

/** Ahorro en porcentaje */
export const KEEPER_SAVINGS_PERCENTAGE_MARKETPLACE =
  KEEPER_SAVINGS_RATE_MARKETPLACE * 100;

// ============================================
// FUNCIONES DE CÁLCULO DE PRECIOS
// ============================================

/**
 * Calcula el precio que paga el cliente (paidPrice) a partir del precio base (realPrice)
 * Incluye la tarifa de servicio de SomosBigo (12.5%)
 *
 * @param realPrice - Precio base de la orden
 * @param discountPercentage - Porcentaje de descuento (0-1), opcional
 * @returns El precio total que paga el cliente
 */
export function calculatePaidPrice(
  realPrice: number,
  discountPercentage: number = 0
): number {
  return realPrice * (1 + SERVICE_FEE_RATE) * (1 - discountPercentage);
}

/**
 * Calcula el precio base (realPrice) a partir del precio pagado (paidPrice)
 *
 * @param paidPrice - Precio total pagado por el cliente
 * @param discountPercentage - Porcentaje de descuento (0-1), opcional
 * @returns El precio base sin tarifa de servicio
 */
export function calculateRealPrice(
  paidPrice: number,
  discountPercentage: number = 0
): number {
  return paidPrice / ((1 + SERVICE_FEE_RATE) * (1 - discountPercentage));
}

/**
 * Calcula la tarifa de servicio que paga el cliente
 * Útil para mostrar desglosado en la UI
 *
 * @param realPrice - Precio base de la orden
 * @returns El monto de la tarifa de servicio
 */
export function calculateServiceFee(realPrice: number): number {
  return realPrice * SERVICE_FEE_RATE;
}

// ============================================
// FUNCIONES DE CÁLCULO DE COMISIONES MARKETPLACE
// ============================================

export type KeeperPlan = "standard" | "marketplace" | "plus";
// TODO: Agregar más planes cuando se implemente suscripciones completamente

/**
 * Determina el plan del keeper basado en si tiene MercadoPago vinculado
 *
 * @param hasMercadoPagoLinked - Indica si el keeper tiene MercadoPago vinculado
 * @returns El plan del keeper
 */
export function getKeeperPlan(hasMercadoPagoLinked?: boolean): KeeperPlan {
  return hasMercadoPagoLinked ? "marketplace" : "standard";
}

/**
 * Obtiene la comisión al cuidador según su plan/tipo de pago
 *
 * @param plan - Tipo de plan del keeper
 * @returns La tasa de comisión al cuidador (0-1)
 */
export function getKeeperCommissionRate(plan: KeeperPlan): number {
  switch (plan) {
    case "plus":
      return 0; // 0% comisión para Plus
    case "marketplace":
      return KEEPER_COMMISSION_RATE_MARKETPLACE;
    case "standard":
    default:
      return KEEPER_COMMISSION_RATE_STANDARD;
  }
}

/**
 * Obtiene la comisión al cuidador en porcentaje según su plan
 *
 * @param plan - Tipo de plan del keeper
 * @returns La comisión en porcentaje (0-100)
 */
export function getKeeperCommissionPercentage(plan: KeeperPlan): number {
  return getKeeperCommissionRate(plan) * 100;
}

/**
 * Calcula el marketplace_fee de MercadoPago (lo que SomosBigo recibe)
 *
 * Incluye:
 * - Tarifa de servicio (12.5% sobre realPrice)
 * - Comisión al cuidador (variable según plan)
 *
 * @param realPrice - Precio base de la orden
 * @param plan - Plan del keeper (afecta la comisión)
 * @returns El monto total que SomosBigo recibe como marketplace_fee
 */
export function calculateMarketplaceFee(
  realPrice: number,
  plan: KeeperPlan = "marketplace"
): number {
  const serviceFee = realPrice * SERVICE_FEE_RATE;
  const keeperCommission = realPrice * getKeeperCommissionRate(plan);
  return serviceFee + keeperCommission;
}

/**
 * Calcula lo que recibe el keeper después de las comisiones
 *
 * @param paidPrice - Precio total pagado por el cliente
 * @param realPrice - Precio base de la orden
 * @param plan - Plan del keeper
 * @returns El monto neto que recibe el keeper
 */
export function calculateKeeperNetAmount(
  paidPrice: number,
  realPrice: number,
  plan: KeeperPlan = "marketplace"
): number {
  const marketplaceFee = calculateMarketplaceFee(realPrice, plan);
  return paidPrice - marketplaceFee;
}

/**
 * Calcula la comisión que paga el keeper (el monto)
 * Útil para mostrar desglosado en la UI del keeper
 *
 * @param realPrice - Precio base de la orden
 * @param plan - Plan del keeper
 * @returns El monto de la comisión que paga el keeper
 */
export function calculateKeeperCommission(
  realPrice: number,
  plan: KeeperPlan
): number {
  return realPrice * getKeeperCommissionRate(plan);
}

/**
 * Calcula el ahorro del keeper por tener MercadoPago vinculado
 * Compara lo que hubiera pagado con plan standard vs lo que paga con marketplace
 *
 * @param realPrice - Precio base de la orden
 * @param plan - Plan actual del keeper
 * @returns El monto ahorrado (0 si es plan standard)
 */
export function calculateKeeperSavings(
  realPrice: number,
  plan: KeeperPlan
): number {
  if (plan !== "marketplace") return 0;
  const standardCommission = realPrice * KEEPER_COMMISSION_RATE_STANDARD;
  const marketplaceCommission = realPrice * KEEPER_COMMISSION_RATE_MARKETPLACE;
  return standardCommission - marketplaceCommission;
}
