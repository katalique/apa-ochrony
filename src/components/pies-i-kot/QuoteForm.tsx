import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { quoteSchema } from "@/lib/quote-schema";
import { requestQuote } from "@/lib/quotes.functions";
import content from "@/content/pies-i-kot.json";

export function QuoteForm({ ready }: { ready: boolean }) {
  const [error, setError] = useState("");
  const sendQuote = useServerFn(requestQuote);
  const mutation = useMutation({ mutationFn: sendQuote });
  const disabled = !ready || mutation.isPending;
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (disabled) return;
    const fields = new FormData(event.currentTarget);
    const parsed = quoteSchema.safeParse({
      name: fields.get("name"),
      email: fields.get("email"),
      phone: fields.get("phone"),
      pet_name: fields.get("pet_name"),
      trap: fields.get("website"),
      pet_type: fields.get("pet_type"),
      consent: fields.has("consent"),
    });
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      setError(issue?.message ?? "Sprawdź dane w formularzu.");
      const field = event.currentTarget.elements.namedItem(String(issue?.path[0]));
      if (field instanceof HTMLInputElement) field.focus();
      return;
    }
    setError("");
    mutation.mutate({ data: parsed.data });
  }
  return (
    <section className="offer" id="oferta" tabIndex={-1}>
      <div className="wrap split">
        <div>
          <h2>{content.oferta.h2}</h2>
          <p>{content.oferta.lead}</p>
        </div>
        {mutation.data?.ok ? (
          <div role="status">
            <h3>Prośba o ofertę zapisana!</h3>
            <button className="action" onClick={() => mutation.reset()}>
              Wyślij kolejne zgłoszenie
            </button>
          </div>
        ) : (
          <form method="post" aria-label="Prośba o ofertę" onSubmit={submit}>
            <fieldset disabled={disabled}>
              <legend>Dla kogo szukasz ochrony?</legend>
              <div className="choices">
                <label>
                  <input type="radio" name="pet_type" value="dog" defaultChecked />
                  Dla psa
                </label>
                <label>
                  <input type="radio" name="pet_type" value="cat" />
                  Dla kota
                </label>
              </div>
              <div className="fields">
                <label>
                  Twoje imię
                  <input
                    name="name"
                    autoComplete="given-name"
                    required
                    minLength={2}
                    maxLength={100}
                  />
                </label>
                <label>
                  Imię pupila (opcjonalnie)
                  <input name="pet_name" maxLength={100} />
                </label>
                <label>
                  Adres e-mail
                  <input name="email" type="email" autoComplete="email" required maxLength={200} />
                </label>
                <label>
                  Telefon (opcjonalnie)
                  <input name="phone" type="tel" autoComplete="tel" maxLength={30} />
                </label>
              </div>
              <label className="sr-only" aria-hidden="true">
                Strona internetowa
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
              <label className="consent">
                <input type="checkbox" name="consent" required />
                Zgadzam się na kontakt polisa.one w sprawie tej prośby o ofertę na podany adres
                e-mail lub numer telefonu.
              </label>
              <p className="admin">{content.oferta.administrator}</p>
            </fieldset>
            {(error || mutation.isError || mutation.data?.ok === false) && (
              <p role="alert">{error || "Nie udało się zapisać zgłoszenia. Spróbuj ponownie."}</p>
            )}
            <button className="action" type="submit" disabled={disabled}>
              {mutation.isPending ? "Zapisywanie zgłoszenia…" : content.przyciskOferta}
              <ArrowRight aria-hidden="true" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
