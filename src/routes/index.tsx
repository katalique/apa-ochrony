import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight, PawPrint, Heart, ShieldCheck, Check, Stethoscope, Bone, Dog, Cat, Sparkles, HandHeart, FileCheck2, BadgeCheck, LockKeyhole, Menu, X, CheckCircle2 } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { quoteSchema } from "@/lib/quote-schema";
import { requestQuote } from "@/lib/quotes.functions";
import petsImage from "@/assets/secure-pets.asset.json";

const title = "Secure Dog&Cat — ubezpieczenia psów i kotów";
const description = "Małe łapy, wielka miłość. Poznaj możliwości ubezpieczenia psa lub kota i poproś Secure Dog&Cat o ofertę dopasowaną do Twojego pupila.";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title }, { name: "description", content: description },
    { property: "og:title", content: title }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Brand() {
  return <a href="#" className="brand" aria-label="Secure Dog&Cat — początek strony"><span className="brand-symbol"><PawPrint size={24} strokeWidth={1.7} /></span><span><span className="brand-name">Secure Dog&Cat<span className="text-peach-foreground">.</span></span><span className="brand-tagline">Z troski o małe łapy</span></span></a>;
}

const coverage = [
  { icon: Stethoscope, title: "Leczenie i badania", text: "Sprawdź, czy polisa obejmuje wizyty, diagnostykę i koszty leczenia Twojego pupila." },
  { icon: Heart, title: "Pomoc po wypadku", text: "Dowiedz się, jakie wsparcie przewiduje ubezpieczenie, gdy przydarzy się coś niespodziewanego." },
  { icon: ShieldCheck, title: "Odpowiedzialność OC", text: "Zapytaj o ochronę na wypadek szkód wyrządzonych przez Twojego czworonoga." },
  { icon: HandHeart, title: "Dodatkowe wsparcie", text: "Poznaj dostępne opcje assistance i wybierz te, które pasują do Waszej codzienności." },
];
const faqs = [
  { question: "Czy mogę ubezpieczyć zarówno psa, jak i kota?", answer: "Tak — możesz poprosić nas o ofertę dla psa lub kota. Dostępność konkretnej polisy zależy m.in. od wieku, stanu zdrowia i wymagań wybranego ubezpieczyciela. W formularzu zaznacz, dla jakiego pupila szukasz ochrony." },
  { question: "Co może obejmować ubezpieczenie pupila?", answer: "W zależności od polisy ochrona może obejmować koszty leczenia i diagnostyki, skutki wypadków, odpowiedzialność cywilną lub assistance. Przed decyzją sprawdź zakres, limity, udział własny i wyłączenia w Ogólnych Warunkach Ubezpieczenia (OWU)." },
  { question: "Od czego zależy cena ubezpieczenia?", answer: "Cena zależy od wybranego ubezpieczyciela, zakresu i sumy ubezpieczenia oraz informacji o zwierzęciu, np. jego wieku i rasie. Poproś o indywidualną ofertę — nie podajemy orientacyjnej ceny bez danych potrzebnych do wyceny." },
  { question: "Czy wcześniejsze choroby są objęte ochroną?", answer: "Wcześniejsze choroby mogą podlegać wyłączeniom. Zasady różnią się między polisami, dlatego warto opisać stan zdrowia zwierzęcia doradcy i sprawdzić OWU. Samo złożenie prośby o ofertę nie oznacza objęcia ochroną." },
  { question: "Czy prośba o ofertę zobowiązuje mnie do zakupu?", answer: "Nie. Formularz służy do kontaktu w sprawie oferty. Nie zawierasz przez niego umowy ubezpieczenia ani nie dokonujesz płatności. Decyzję podejmiesz po zapoznaniu się z warunkami proponowanej polisy." },
];

function QuoteForm() {
  const [petType, setPetType] = useState<"dog" | "cat">("dog");
  const [consent, setConsent] = useState(false);
  const [validationError, setValidationError] = useState("");
  const sendQuote = useServerFn(requestQuote);
  const mutation = useMutation({ mutationFn: sendQuote });
  const success = mutation.data?.ok === true;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    const fields = new FormData(event.currentTarget);
    const parsed = quoteSchema.safeParse({ name: fields.get("name"), email: fields.get("email"), phone: fields.get("phone"), pet_name: fields.get("pet_name"), trap: fields.get("website"), pet_type: petType, consent });
    if (!parsed.success) { setValidationError(parsed.error.issues[0]?.message ?? "Sprawdź dane w formularzu."); return; }
    setValidationError("");
    mutation.mutate({ data: parsed.data });
  }

  return <div className="offer-form">{success ? <div className="form-success" role="status"><CheckCircle2 className="mx-auto text-primary" size={45} strokeWidth={1.5} /><h3>Prośba o ofertę zapisana!</h3><p>Dziękujemy za zainteresowanie ochroną Twojego pupila. Twoje zgłoszenie trafiło do Secure Dog&Cat.</p><button className="button button-outline mt-6" onClick={() => { mutation.reset(); setConsent(false); }}>Wyślij kolejne zgłoszenie</button></div> : <form onSubmit={submit} aria-label="Prośba o ofertę">
    <fieldset><legend className="mb-3 text-xs font-semibold">Dla kogo szukasz ochrony?</legend><div className="pet-toggle"><button type="button" aria-pressed={petType === "dog"} onClick={() => setPetType("dog")}><Dog size={20} /> Dla psa</button><button type="button" aria-pressed={petType === "cat"} onClick={() => setPetType("cat")}><Cat size={20} /> Dla kota</button></div></fieldset>
    <div className="form-fields"><label>Twoje imię<input name="name" autoComplete="given-name" placeholder="np. Anna" required minLength={2} maxLength={100} /></label><label>Imię pupila <span className="sr-only">(opcjonalnie)</span><input name="pet_name" placeholder={petType === "dog" ? "np. Leon (opcjonalnie)" : "np. Luna (opcjonalnie)"} maxLength={100} /></label><label>Adres e-mail<input name="email" type="email" autoComplete="email" placeholder="anna@przyklad.pl" required maxLength={200} /></label><label>Telefon (opcjonalnie)<input name="phone" type="tel" autoComplete="tel" placeholder="Twój numer telefonu" maxLength={30} /></label></div>
    <div className="absolute -left-[10000px]" aria-hidden="true"><label>Strona internetowa<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <label className="consent-label"><Checkbox checked={consent} onCheckedChange={(checked) => setConsent(checked === true)} aria-label="Zgoda na kontakt w sprawie oferty" /><span>Zgadzam się na kontakt Secure Dog&Cat w sprawie tej prośby o ofertę na podany adres e-mail lub numer telefonu.</span></label>
    {(validationError || mutation.isError || mutation.data?.ok === false) && <p role="alert" className="form-message">{validationError || "Nie udało się zapisać zgłoszenia. Spróbuj ponownie."}</p>}
    <button className="button button-primary w-full" type="submit" disabled={mutation.isPending}>{mutation.isPending ? "Zapisywanie zgłoszenia…" : "Poproś o ofertę"}<ArrowRight size={17} /></button>
    <p className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground"><LockKeyhole size={11} /> Bez płatności. Bez zobowiązania do zakupu.</p>
  </form>}</div>;
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return <div data-testid={hydrated ? "page-ready" : "page-loading"}>
    <a className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:p-4" href="#tresc">Przejdź do treści</a>
    <header className="page-width site-header"><Brand /><nav className="desktop-nav" aria-label="Nawigacja główna"><a href="#ochrona">Zakres ochrony</a><a href="#jak-to-dziala">Jak to działa?</a><a href="#pytania">Pytania i odpowiedzi</a><a href="#oferta" className="button button-primary">Poproś o ofertę <ArrowRight size={15} /></a></nav><button className="mobile-menu-button" aria-label={menuOpen ? "Zamknij menu" : "Otwórz menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={24} /> : <Menu size={24} />}</button></header>
    {menuOpen && <nav id="mobile-navigation" className="mobile-navigation" aria-label="Nawigacja mobilna"><a href="#ochrona" onClick={() => setMenuOpen(false)}>Zakres ochrony</a><a href="#jak-to-dziala" onClick={() => setMenuOpen(false)}>Jak to działa?</a><a href="#pytania" onClick={() => setMenuOpen(false)}>Pytania i odpowiedzi</a><a href="#oferta" onClick={() => setMenuOpen(false)}>Poproś o ofertę →</a></nav>}
    <main id="tresc">
      <section className="page-width hero" aria-labelledby="hero-title"><div><span className="eyebrow hero-pill"><PawPrint size={12} /> Ubezpieczenia psów i kotów</span><h1 id="hero-title">Małe łapy.<br />Wielka miłość.<br /><em>Spokojna głowa.</em></h1><p className="hero-description">Są częścią rodziny. Zasługują na troskę, która nie kończy się na przytulaniu. Znajdź ubezpieczenie dla swojego psa lub kota i zadbaj o Wasze jutro.</p><div className="hero-actions"><a href="#oferta" className="button button-primary">Znajdź ochronę dla pupila <ArrowRight size={16} /></a><a href="#ochrona" className="button button-outline">Poznaj zakres ochrony</a></div><p className="hero-note"><Check size={13} className="text-primary" /> Prośba o ofertę bez zobowiązań</p><div className="hero-bottom"><span><Heart size={15} className="text-primary" /> Dla psów i kotów</span><span><ShieldCheck size={15} className="text-primary" /> Ochrona dopasowana do potrzeb</span></div></div>
        <div className="hero-photo"><img src={petsImage.url} alt="Golden retriever i szary kot odpoczywający razem na jasnej kanapie" fetchPriority="high" width={1152} height={1440} /><div className="photo-badge photo-badge-top"><span className="icon-disc"><ShieldCheck size={20} /></span><span><strong>Małe łapy, wielka troska</strong><small>Bo rodzina ma też cztery łapy</small></span></div><div className="photo-badge photo-badge-bottom"><span className="icon-disc bg-peach text-peach-foreground"><Heart size={20} /></span><span><strong>Ich dobro. Twój spokój.</strong><small>Blisko w każdej chwili</small></span></div><span className="photo-caption"><PawPrint size={12} /> Razem lepiej. Razem bezpieczniej.</span></div>
      </section>
      <div className="values-strip"><div className="page-width values-inner"><div><PawPrint size={20} strokeWidth={1.5} /> Psy i koty pod dobrą opieką</div><div><FileCheck2 size={20} strokeWidth={1.5} /> Warunki, które warto poznać</div><div><HandHeart size={20} strokeWidth={1.5} /> Pomoc w wyborze ochrony</div><div><BadgeCheck size={20} strokeWidth={1.5} /> Bez zobowiązań na start</div></div></div>
      <section id="ochrona" className="page-width section" aria-labelledby="coverage-title"><div className="section-heading"><span className="eyebrow">Na dobre i na te trudniejsze chwile</span><h2 id="coverage-title">Bo troska to coś więcej niż głaskanie.</h2><p>Nie wszystko da się przewidzieć. Warto wiedzieć, o jakie możliwości<br className="hidden md:block" /> ochrony zapytać, wybierając ubezpieczenie dla pupila.</p></div><div className="coverage-grid">{coverage.map(({ icon: Icon, title: heading, text }) => <article key={heading} className="coverage-card"><span className="coverage-icon"><Icon size={23} strokeWidth={1.5} /></span><h3>{heading}</h3><p>{text}</p></article>)}</div><p className="section-footnote">Przykładowe możliwości ochrony. Dostępność, limity i wyłączenia zależą od wybranej polisy i jej OWU.</p></section>
      <section id="jak-to-dziala" className="page-width process-section" aria-labelledby="process-title"><div><span className="eyebrow"><Sparkles size={12} /> Prościej, niż myślisz</span><h2 id="process-title">Kilka kroków.<br />Dużo więcej spokoju.</h2><p>Ty znasz swojego pupila najlepiej.<br />My pomożemy Ci poznać możliwości ochrony.</p></div><div className="process-steps">{[{ title: "Opowiedz nam o pupilu", text: "Zaznacz psa lub kota i zostaw kontakt w krótkim formularzu." }, { title: "Poznaj swoją ofertę", text: "Omów z doradcą potrzeby pupila, zakres ochrony i warunki polisy." }, { title: "Wybierz świadomie", text: "Porównaj warunki i zdecyduj, czy proponowana ochrona jest dla Was." }].map((step, index) => <div key={step.title}><div className="step-number"><span>0{index + 1}</span></div><h3>{step.title}</h3><p>{step.text}</p></div>)}</div></section>
      <section id="pytania" className="page-width section faq-layout" aria-labelledby="faq-title"><div className="split-heading"><span className="eyebrow">Dobrze wiedzieć</span><h2 id="faq-title">Małe i duże pytania?<br />Porozmawiajmy.</h2><p>Ubezpieczenia nie muszą być zagadką.<br />Zacznijmy od tego, co najważniejsze.</p><a className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-primary" href="#oferta">Mam inne pytanie <ArrowRight size={15} /></a></div><Accordion type="single" collapsible>{faqs.map((faq, i) => <AccordionItem key={faq.question} value={`faq-${i}`}><AccordionTrigger className="py-5 text-[13px] font-medium hover:no-underline">{faq.question}</AccordionTrigger><AccordionContent className="pr-5 text-xs leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent></AccordionItem>)}</Accordion></section>
      <section id="oferta" className="offer-section" aria-labelledby="offer-title"><div className="page-width offer-layout"><div className="split-heading"><span className="eyebrow"><PawPrint size={13} /> Pierwszy krok do ochrony</span><h2 id="offer-title">Twój pupil jest wyjątkowy.<br />Jego ochrona też powinna.</h2><p>Zostaw kontakt i poproś o ofertę.<br />Porozmawiajmy o tym, co jest ważne dla Was.</p><div className="offer-list"><span><CheckCircle2 size={16} /> Oferta dopasowana do Twojego pupila</span><span><CheckCircle2 size={16} /> Pomoc w zrozumieniu warunków polisy</span><span><CheckCircle2 size={16} /> Decyzja o zakupie zawsze należy do Ciebie</span></div><div className="mt-8 inline-flex items-center gap-3"><Bone size={30} className="text-peach-foreground" strokeWidth={1.3} /><p className="!m-0 !text-xs">Dla merdających ogonów<br />i cichych pomruków.</p></div></div><QuoteForm /></div></section>
    </main>
    <footer className="page-width footer"><Brand /><p>© 2026 Secure Dog&Cat. Z troski o Twojego pupila.<br />Strona informacyjna. Ochrona obowiązuje na warunkach zawartej umowy i OWU.</p></footer>
  </div>;
}
