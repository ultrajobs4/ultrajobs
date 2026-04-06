/** Référence de paiement UltraJobs : UJ-<timestamp> */

export function generatePaymentReference(): string {
  return `UJ-${Date.now()}`;
}
