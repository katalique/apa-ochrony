import { createServerFn } from "@tanstack/react-start";
import { quoteSchema } from "./quote-schema";

export const requestQuote = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => quoteSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { trap, ...fields } = data;
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin.from("quote_requests").insert({ id, ...fields });
    if (error) {
      console.error("Quote request storage failed", error.code);
      return { ok: false as const };
    }
    if (!trap) {
      const { notifyOwner } = await import("@lovable.dev/email-js");
      const result = await notifyOwner(
        {
          subject: "polisa.one — nowa prośba o ofertę",
          text: `Nowa prośba o ofertę ubezpieczenia.\nImię: ${data.name}\nE-mail: ${data.email}\nTelefon: ${data.phone || "Nie podano"}\nZwierzę: ${data.pet_type === "dog" ? "Pies" : "Kot"}\nImię zwierzęcia: ${data.pet_name || "Nie podano"}\nZgłoszenie: ${id}`,
          replyTo: data.email,
        },
        { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `quote-${id}` },
      );
      console.log("owner notification", JSON.stringify(result));
      if (result.sent)
        await supabaseAdmin.from("quote_requests").update({ notification_sent: true }).eq("id", id);
    }
    return { ok: true as const };
  });
