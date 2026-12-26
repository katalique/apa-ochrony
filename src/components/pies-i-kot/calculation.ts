import content from "@/content/pies-i-kot.json";

export function calculateBill(input: string, limit: number) {
  // Allow grouped thousands and a decimal comma. Round only the refund to grosze.
  const amount = input.trim();
  if (!/^(?:\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)(?:[,.]\d{1,2})?$/.test(amount)) return null;
  const [whole, fraction = ""] = amount.replace(/\s/g, "").split(/[,.]/);
  const bill = Number(whole + fraction.padEnd(2, "0"));
  if (bill <= 0 || !Number.isSafeInteger(bill) || bill > Number.MAX_SAFE_INTEGER / 100) return null;
  const refund = Math.min(Math.round(bill * (1 - content.rachunek.udzial)), limit * 100);
  return { refund: refund / 100, own: (bill - refund) / 100 };
}
