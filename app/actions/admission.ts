"use server";

import { flattenError } from "zod";
import { admissionFormSchema } from "@/lib/schemas/admission";
import { submitAdmissionLead } from "@/lib/xano";

export type AdmissionActionState = {
  ok: boolean;
  message: string;
  fieldErrors: Partial<
    Record<
      | "fullName"
      | "email"
      | "phone"
      | "phoneLocal"
      | "phoneDialCode"
      | "countryOfResidence"
      | "message"
      | "topic"
      | "acceptCgu",
      string
    >
  >;
};

export const admissionActionInitialState: AdmissionActionState = {
  ok: false,
  message: "",
  fieldErrors: {},
};

function firstFieldMessage(
  errors: string[] | undefined,
): string | undefined {
  return errors?.[0];
}

export async function submitAdmissionAction(
  _prev: AdmissionActionState,
  formData: FormData,
): Promise<AdmissionActionState> {
  const parsed = admissionFormSchema.safeParse({
    fullName: String(formData.get("fullName") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    countryOfResidence: String(formData.get("countryOfResidence") ?? "").trim(),
    phoneDialCode: String(formData.get("phoneDialCode") ?? "").trim(),
    phoneLocal: String(formData.get("phoneLocal") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
    topic: String(formData.get("topic") ?? "").trim(),
    acceptCgu: String(formData.get("acceptCgu") ?? ""),
  });

  if (!parsed.success) {
    const flattened = flattenError(parsed.error);
    const fieldErrors = flattened.fieldErrors ?? {};
    return {
      ok: false,
      message: "Merci de corriger les champs indiqués.",
      fieldErrors: {
        fullName: firstFieldMessage(fieldErrors.fullName),
        email: firstFieldMessage(fieldErrors.email),
        phoneLocal: firstFieldMessage(fieldErrors.phoneLocal),
        phoneDialCode: firstFieldMessage(fieldErrors.phoneDialCode),
        countryOfResidence: firstFieldMessage(fieldErrors.countryOfResidence),
        message: firstFieldMessage(fieldErrors.message),
        topic: firstFieldMessage(fieldErrors.topic),
        acceptCgu: firstFieldMessage(fieldErrors.acceptCgu),
      },
    };
  }

  const result = await submitAdmissionLead(parsed.data);

  if (result.error) {
    return {
      ok: false,
      message: result.error,
      fieldErrors: {},
    };
  }

  return {
    ok: true,
    message:
      "Demande enregistrée. Notre équipe vous recontacte sous 72 heures ouvrables (lundi–vendredi, hors jours fériés en Côte d’Ivoire).",
    fieldErrors: {},
  };
}
