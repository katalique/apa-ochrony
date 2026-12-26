import { useEffect, useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import content from "@/content/pies-i-kot.json";
import { Comparison } from "./Comparison";
import { QuoteForm } from "./QuoteForm";
import { Intro, type Look } from "./Intro";

const DOMYSLNY = "piorko";
const { warunki, wylaczenia, faq, dokumenty, stopka } = content;

function Rules({ items }: { items: typeof warunki.punkty }) {
  return (
    <ul className="rules">
      {items.map(({ t, d }) => (
        <li key={t}>
          <h3>{t}</h3>
          <p>{d}</p>
        </li>
      ))}
    </ul>
  );
}

export function Landing() {
  const [look, setLook] = useState<Look | null>(null);
  useEffect(() => {
    function readLook() {
      const value = new URLSearchParams(location.search).get("wyglad");
      setLook(value === "slonce" || value === "po-kapieli" ? value : DOMYSLNY);
    }
    readLook();
    window.addEventListener("popstate", readLook);
    return () => window.removeEventListener("popstate", readLook);
  }, []);
  return (
    <div className="policy" data-look={look ?? DOMYSLNY}>
      <main>
        <Intro look={look} />
        <section className="wrap split eligibility">
          <h2>{warunki.h2}</h2>
          <Rules items={warunki.punkty} />
        </section>
        <Comparison />
        <section className="exclusions">
          <div className="wrap">
            <h2>{wylaczenia.h2}</h2>
            <p>{wylaczenia.lead}</p>
            <Rules items={wylaczenia.glowne} />
            <div className="split additional">
              <h3>{wylaczenia.tezNieTytul}</h3>
              <ul>
                {wylaczenia.tezNie.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section className="wrap split questions">
          <h2>{faq.h2}</h2>
          <div>
            {faq.lista.map(({ p, o }) => (
              <details key={p}>
                <summary>
                  {p}
                  <Plus aria-hidden="true" />
                </summary>
                <p>{o}</p>
              </details>
            ))}
          </div>
        </section>
        <QuoteForm ready={look !== null} />
        <section className="wrap split documents">
          <h2>{dokumenty.h2}</h2>
          <ul>
            {dokumenty.lista.map(({ tytul, co, url }) => (
              <li key={url}>
                <a href={url}>
                  {tytul}
                  <ArrowUpRight aria-hidden="true" />
                </a>
                <p>{co}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer className="wrap split">
        <div>
          <strong>{stopka.firma}</strong>
          <p>{stopka.nip}</p>
          <p>{stopka.rejestr}</p>
        </div>
        <p>{stopka.opis}</p>
      </footer>
    </div>
  );
}
