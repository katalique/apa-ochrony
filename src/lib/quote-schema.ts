import { z } from "zod";

export const quoteSchema = z.object({
  name: z.string().trim().min(2, "Podaj imię (minimum 2 znaki).").max(100),
  email: z.string().trim().email("Podaj poprawny adres e-mail.").max(200),
  phone: z.string().trim().max(30).refine((value) => !value || /^[+\d\s()-]{7,30}$/.test(value), "Podaj poprawny numer telefonu."),
  pet_type: z.enum(["dog", "cat"]),
  pet_name: z.string().trim().max(100),
  consent: z.literal(true, { error: "Potrzebujemy zgody na kontakt w sprawie oferty." }),
  trap: z.string().max(200),
});