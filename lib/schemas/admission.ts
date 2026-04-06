import { z } from "zod";

export const admissionTopicSchema = z.enum([
  "bootcamps",
  "hub",
  "travel",
  "events",
]);

export const admissionFormSchema = z.object({
  fullName: z.string().min(2, "Minimum 2 caractères."),
  email: z.string().email("Adresse e-mail invalide."),
  countryOfResidence: z.string().min(1, "Indiquez votre pays de résidence."),
  phoneDialCode: z.string().min(1, "Indicatif requis."),
  phoneLocal: z.string().min(6, "Numéro trop court."),
  message: z.string().min(10, "Votre message doit contenir au moins 10 caractères."),
  topic: admissionTopicSchema,
  acceptCgu: z
    .string()
    .refine((val) => val === "on", {
      message: "Vous devez accepter les CGU pour envoyer votre demande.",
    }),
});

export type AdmissionFormValues = z.infer<typeof admissionFormSchema>;
export type AdmissionTopic = z.infer<typeof admissionTopicSchema>;
