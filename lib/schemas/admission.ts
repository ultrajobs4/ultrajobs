import { z } from "zod";

export const admissionTopicSchema = z.enum([
  "bootcamps",
  "hub",
  "travel",
  "events",
]);

export const admissionFormSchema = z.object({
  civilite: z.string().min(1, "Civilité requise."),
  prenom: z.string().min(2, "Minimum 2 caractères."),
  nom_de_famille: z.string().min(2, "Minimum 2 caractères."),
  birthDay: z
    .string()
    .regex(/^\d+$/, "Jour invalide.")
    .refine((v) => {
      const n = Number(v);
      return Number.isInteger(n) && n >= 1 && n <= 31;
    }, "Jour invalide."),
  birthMonth: z
    .string()
    .regex(/^\d+$/, "Mois invalide.")
    .refine((v) => {
      const n = Number(v);
      return Number.isInteger(n) && n >= 1 && n <= 12;
    }, "Mois invalide."),
  birthYear: z
    .string()
    .regex(/^\d+$/, "Année invalide.")
    .refine((v) => {
      const n = Number(v);
      const current = new Date().getFullYear();
      return Number.isInteger(n) && n >= 1900 && n <= current;
    }, "Année invalide."),
  email: z.string().email("Adresse e-mail invalide."),
  pays: z.string().min(1, "Indiquez votre pays de résidence."),
  telephone_dial_code: z.string().min(1, "Indicatif requis."),
  telephone_local: z
    .string()
    .min(6, "Numéro trop court.")
    .regex(/^\d+$/, "Le numéro doit contenir uniquement des chiffres."),
  whatsapp_dial_code: z.string().optional().or(z.literal("")),
  whatsapp_local: z.string().optional().or(z.literal("")),
  programme: z.string().min(1, "Programme requis."),
  bootcamp: z.string().min(1, "Bootcamp requis."),
  langue_certificat: z.string().min(1, "Langue requise."),
  preference_de_format: z.string().optional().or(z.literal("")),
  schedule_preference: z.string().optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .optional()
    .or(z.literal("")),
  topic: admissionTopicSchema,
  conditions_acceptees: z
    .string()
    .refine((val) => val === "on", {
      message: "Vous devez accepter les CGU pour envoyer votre demande.",
    }),
});

export type AdmissionFormValues = z.infer<typeof admissionFormSchema>;
export type AdmissionTopic = z.infer<typeof admissionTopicSchema>;
