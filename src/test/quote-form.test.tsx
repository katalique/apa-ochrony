import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { QuoteForm } from "@/components/pies-i-kot/QuoteForm";

const send = vi.hoisted(() => vi.fn());
vi.mock("@tanstack/react-start", () => ({ useServerFn: () => send }));
vi.mock("@/lib/quotes.functions", () => ({ requestQuote: send }));

it("Blokuje formularz przed uruchomieniem, obsługuje błąd zapisu i ponowienie", async () => {
  const client = new QueryClient();
  const form = (ready: boolean) => (
    <QueryClientProvider client={client}>
      <QuoteForm ready={ready} />
    </QueryClientProvider>
  );
  const view = render(form(false));
  const submit = screen.getByRole("button");
  expect(submit).toBeDisabled();
  expect(screen.getByRole("form")).toHaveAttribute("method", "post");
  view.rerender(form(true));
  fireEvent.change(screen.getByLabelText("Twoje imię"), { target: { value: "Test" } });
  fireEvent.change(screen.getByLabelText("Adres e-mail"), {
    target: { value: "test@example.invalid" },
  });
  fireEvent.click(screen.getByLabelText("Dla kota"));
  fireEvent.click(screen.getByRole("checkbox"));
  let finish!: (value: { ok: boolean }) => void;
  send
    .mockReturnValueOnce(
      new Promise((resolve) => {
        finish = resolve;
      }),
    )
    .mockResolvedValueOnce({ ok: true });
  fireEvent.click(submit);
  expect(await screen.findByText("Zapisywanie zgłoszenia…")).toBeDisabled();
  finish({ ok: false });
  expect(await screen.findByRole("alert")).toHaveTextContent("Nie udało się zapisać zgłoszenia.");
  fireEvent.click(submit);
  expect(await screen.findByRole("status")).toHaveTextContent("Prośba o ofertę zapisana!");
  expect(send).toHaveBeenCalledTimes(2);
  expect(send.mock.calls[1]?.[0].data).toMatchObject({ pet_type: "cat", consent: true, trap: "" });
});
