import { useState } from "react";
import content from "@/content/pies-i-kot.json";
import { calculateBill } from "./calculation";

const { rachunek: bill, warianty: table } = content;
const money = new Intl.NumberFormat("pl-PL", {
  style: "currency",
  currency: "PLN",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
  useGrouping: true,
});

export function Comparison() {
  const [amount, setAmount] = useState(String(bill.start));
  const [index, setIndex] = useState(0);
  const variant = bill.warianty[index]!;
  const result = calculateBill(amount, variant.suma);
  function picker(name: string) {
    return (
      <fieldset className="variants">
        <legend>Wariant</legend>
        <div className="choices">
          {bill.warianty.map(({ id, nazwa }, i) => (
            <label key={id}>
              <input type="radio" name={name} checked={index === i} onChange={() => setIndex(i)} />
              {nazwa}
            </label>
          ))}
        </div>
      </fieldset>
    );
  }
  return (
    <>
      <section className="example">
        <div className="wrap">
          <h2>{bill.h2}</h2>
          <div className="receipt">
            <div>
              <label>
                {bill.etykieta}
                <input
                  className="bill"
                  type="text"
                  inputMode="decimal"
                  value={amount}
                  aria-invalid={!result}
                  aria-describedby={result ? undefined : "kwota-blad"}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </label>
              {picker("rachunek")}
            </div>
            <div aria-live="polite" aria-atomic="true" className="totals">
              {result ? (
                <dl>
                  <div>
                    <dt>{bill.zwrot}</dt>
                    <dd>{money.format(result.refund)}</dd>
                  </div>
                  <div>
                    <dt>{bill.wlasny}</dt>
                    <dd>{money.format(result.own)}</dd>
                  </div>
                </dl>
              ) : (
                <p id="kwota-blad">Wpisz dodatnią kwotę w złotych. Grosze podaj po przecinku.</p>
              )}
            </div>
          </div>
          {variant.id === "standard" && <p className="sublimit">{bill.standardChoroba}</p>}
          <p className="note">{bill.uwaga}</p>
        </div>
      </section>
      <section className="wrap comparison">
        <div className="split">
          <h2 id="warianty">{table.h2}</h2>
          <p>{table.lead}</p>
        </div>
        {picker("tabela")}
        <table aria-labelledby="warianty">
          <thead>
            <tr>
              <th scope="col">Zakres</th>
              {table.nazwy.map((name, i) => (
                <th key={name} scope="col" data-selected={i === index}>
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.wiersze.map(({ co, v }) => (
              <tr key={co}>
                <th scope="row">{co}</th>
                {v.map((value, i) => (
                  <td key={table.nazwy[i]} data-selected={i === index}>
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="note">{table.stopka}</p>
      </section>
    </>
  );
}
