import { describe, expect, it } from "vitest";
import { quoteSchema } from "@/lib/quote-schema";

const request = { name: "Anna", email: "anna@example.com", phone: "", pet_type: "dog", pet_name: "Burek", consent: true, trap: "" };

describe("Prośba o ofertę", () => {
  it("przyjmuje zgłoszenie dla psa i kota", () => {
    expect(quoteSchema.safeParse(request).success).toBe(true);
    expect(quoteSchema.safeParse({ ...request, pet_type: "cat" }).success).toBe(true);
  });
  it("wymaga zgody na kontakt", () => {
    expect(quoteSchema.safeParse({ ...request, consent: false }).success).toBe(false);
  });
  it("wymaga poprawnego adresu e-mail", () => {
    expect(quoteSchema.safeParse({ ...request, email: "zly-adres" }).success).toBe(false);
  });
  it("nie wymaga telefonu, ale sprawdza podany numer", () => {
    expect(quoteSchema.safeParse({ ...request, phone: "+48 600 100 200" }).success).toBe(true);
    expect(quoteSchema.safeParse({ ...request, phone: "abc" }).success).toBe(false);
  });
});