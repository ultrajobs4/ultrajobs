export type DialCodeOption = {
  value: string;
  label: string;
};

export { WORLD_DIAL_CODES as PHONE_DIAL_CODES } from "./world-data.generated";

export function combineInternationalPhone(
  dialCodeDigits: string,
  localNumber: string,
): string {
  const code = dialCodeDigits.replace(/\D/g, "");
  const local = localNumber.replace(/[^\d\s]/g, "").replace(/\s+/g, " ").trim();
  if (!code || !local) {
    return local ? local : "";
  }
  return `+${code} ${local}`;
}
