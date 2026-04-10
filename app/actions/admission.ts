"use server";

import { flattenError } from "zod";
import { admissionFormSchema } from "@/lib/schemas/admission";
import { submitAdmissionLead } from "@/lib/xano";

export type AdmissionActionState = {
  ok: boolean;
  message: string;
  fieldErrors: Partial<
    Record<
      | "civilite"
      | "prenom"
      | "nom_de_famille"
      | "birthDay"
      | "birthMonth"
      | "birthYear"
      | "email"
      | "pays"
      | "telephone_dial_code"
      | "telephone_local"
      | "whatsapp_dial_code"
      | "whatsapp_local"
      | "programme"
      | "bootcamp"
      | "langue_certificat"
      | "preference_de_format"
      | "schedule_preference"
      | "message"
      | "topic"
      | "conditions_acceptees",
      string
    >
  >;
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
    civilite: String(formData.get("civilite") ?? "").trim(),
    prenom: String(formData.get("prenom") ?? "").trim(),
    nom_de_famille: String(formData.get("nom_de_famille") ?? "").trim(),
    birthDay: String(formData.get("birthDay") ?? "").trim(),
    birthMonth: String(formData.get("birthMonth") ?? "").trim(),
    birthYear: String(formData.get("birthYear") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    pays: String(formData.get("pays") ?? "").trim(),
    telephone_dial_code: String(formData.get("telephone_dial_code") ?? "").trim(),
    telephone_local: String(formData.get("telephone_local") ?? "").trim(),
    whatsapp_dial_code: String(formData.get("whatsapp_dial_code") ?? "").trim(),
    whatsapp_local: String(formData.get("whatsapp_local") ?? "").trim(),
    programme: String(formData.get("programme") ?? "").trim(),
    bootcamp: String(formData.get("bootcamp") ?? "").trim(),
    langue_certificat: String(formData.get("langue_certificat") ?? "").trim(),
    preference_de_format: String(formData.get("preference_de_format") ?? "").trim(),
    schedule_preference: String(formData.get("schedule_preference") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
    topic: String(formData.get("topic") ?? "").trim(),
    conditions_acceptees: String(formData.get("conditions_acceptees") ?? ""),
  });

  if (!parsed.success) {
    const flattened = flattenError(parsed.error);
    const fieldErrors = flattened.fieldErrors ?? {};
    return {
      ok: false,
      message: "Merci de corriger les champs indiqués.",
      fieldErrors: {
        civilite: firstFieldMessage(fieldErrors.civilite),
        prenom: firstFieldMessage(fieldErrors.prenom),
        nom_de_famille: firstFieldMessage(fieldErrors.nom_de_famille),
        birthDay: firstFieldMessage(fieldErrors.birthDay),
        birthMonth: firstFieldMessage(fieldErrors.birthMonth),
        birthYear: firstFieldMessage(fieldErrors.birthYear),
        email: firstFieldMessage(fieldErrors.email),
        pays: firstFieldMessage(fieldErrors.pays),
        telephone_dial_code: firstFieldMessage(fieldErrors.telephone_dial_code),
        telephone_local: firstFieldMessage(fieldErrors.telephone_local),
        whatsapp_dial_code: firstFieldMessage(fieldErrors.whatsapp_dial_code),
        whatsapp_local: firstFieldMessage(fieldErrors.whatsapp_local),
        programme: firstFieldMessage(fieldErrors.programme),
        bootcamp: firstFieldMessage(fieldErrors.bootcamp),
        langue_certificat: firstFieldMessage(fieldErrors.langue_certificat),
        preference_de_format: firstFieldMessage(fieldErrors.preference_de_format),
        schedule_preference: firstFieldMessage(fieldErrors.schedule_preference),
        message: firstFieldMessage(fieldErrors.message),
        topic: firstFieldMessage(fieldErrors.topic),
        conditions_acceptees: firstFieldMessage(fieldErrors.conditions_acceptees),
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
