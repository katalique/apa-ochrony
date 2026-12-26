import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import content from "@/content/pies-i-kot.json";
import feather from "@/assets/pies-i-kot/3-piorko-detal-340.webp";
import drops from "@/assets/pies-i-kot/2-krople-840.webp";
import sun600 from "@/assets/pies-i-kot/1-slonce-600.webp";
import sun960 from "@/assets/pies-i-kot/1-slonce-960.webp";
import sun1254 from "@/assets/pies-i-kot/1-slonce-1254.webp";
import sea600 from "@/assets/pies-i-kot/2-po-kapieli-600.webp";
import sea960 from "@/assets/pies-i-kot/2-po-kapieli-960.webp";
import sea1254 from "@/assets/pies-i-kot/2-po-kapieli-1254.webp";
import leaf600 from "@/assets/pies-i-kot/3-piorko-600.webp";
import leaf960 from "@/assets/pies-i-kot/3-piorko-960.webp";
import leaf1254 from "@/assets/pies-i-kot/3-piorko-1254.webp";

const photos = {
  slonce: {
    small: sun600,
    medium: sun960,
    large: sun1254,
    alt: "Pies i śpiący kot w plamie słońca.",
  },
  "po-kapieli": {
    small: sea600,
    medium: sea960,
    large: sea1254,
    alt: "Mokry pies otrząsa się obok kota z kroplą na nosie.",
  },
  piorko: {
    small: leaf600,
    medium: leaf960,
    large: leaf1254,
    alt: "Kot śledzi piórko, pies patrzy w obiektyw.",
  },
};
export type Look = keyof typeof photos;
const title = content.h1.split(" ");
const { zwrot } = content;
const [prefix, number] = zwrot.liczba.split(" ");

function Layer({ look }: { look: Look }) {
  switch (look) {
    case "piorko":
      return <img className="feather" src={feather} alt="" />;
    case "slonce":
      return <div className="sunlight" />;
    case "po-kapieli":
      return (
        <div className="spray">
          <img src={drops} alt="" />
          <img src={drops} alt="" />
          <img src={drops} alt="" />
        </div>
      );
  }
}

export function Intro({ look }: { look: Look | null }) {
  const ref = useRef<HTMLDivElement>(null);
  const photo = look && photos[look];

  useEffect(() => {
    const root = ref.current;
    if (!root || !look) return;
    const hero = root.querySelector<HTMLElement>(".hero")!;
    const plume = root.querySelector<HTMLElement>(".feather");
    const amount = root.querySelector<HTMLElement>(".amount")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const draw = () => {
      frame = 0;
      if (reduce.matches) {
        root.style.removeProperty("--p");
        plume?.style.removeProperty("transform");
        return;
      }
      const h = hero.offsetHeight,
        w = hero.clientWidth;
      const p = Math.min(1, Math.max(0, window.scrollY / h));
      root.style.setProperty("--p", String(p));
      if (!plume) return;
      const size = plume.offsetWidth;
      const dx =
        Math.min(w - size * 0.53, amount.getBoundingClientRect().right + size * 0.57) -
        size / 2 -
        plume.offsetLeft;
      const dy =
        amount.getBoundingClientRect().top +
        window.scrollY +
        amount.offsetHeight / 2 -
        size * 0.55 -
        plume.offsetTop;
      const wave = Math.sin(p * Math.PI * 2);
      const portrait = w < 760;
      const drift = portrait
        ? w * 0.055 * Math.exp(-(((p - 0.3) / 0.115) ** 2))
        : -w * 0.048 * wave;
      const scale = 1 - 0.2 * p - (portrait ? 0.46 * Math.exp(-(((p - 0.3) / 0.16) ** 2)) : 0);
      const x = dx * p + drift;
      const y = dy * p + h * 0.07 * Math.sin(p * Math.PI);
      const angle = -18 + 49 * p + 26 * wave;
      plume.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg) scale(${scale})`;
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const observer = new ResizeObserver(queue);
    observer.observe(amount);
    observer.observe(hero);
    draw();
    window.addEventListener("scroll", queue, { passive: true });
    reduce.addEventListener("change", queue);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", queue);
      reduce.removeEventListener("change", queue);
      cancelAnimationFrame(frame);
      root.style.removeProperty("--p");
    };
  }, [look]);

  return (
    <div className="intro" ref={ref}>
      <section className="hero" aria-labelledby="temat">
        <header>
          <div className="mark">
            <svg width="40" height="38" viewBox="0 0 42 38" aria-hidden="true">
              <path
                fill="currentColor"
                d="M2 17C2 7 11 1 24 2c1 13-7 21-22 21zm8 18C10 22 21 9 40 10c0 16-11 25-30 25z"
                fillRule="evenodd"
              />
            </svg>
            polisa.one
          </div>
          <a href="#oferta">{content.przyciskOferta}</a>
        </header>
        <div className="copy">
          <h1 id="temat">
            <span>{title[0]}</span> <span>{title.slice(1, 4).join(" ")}</span>{" "}
            <span>{title.slice(4).join(" ")}</span>
          </h1>
          <a href="#zwrot" className="action">
            {content.przyciskZakres}
            <ArrowDown aria-hidden="true" />
          </a>
        </div>
        {photo && (
          <div className="scene">
            <img
              className="pets"
              fetchPriority="high"
              sizes="(min-width: 760px) 55vw, 100vw"
              srcSet={photo.small + " 600w, " + photo.medium + " 960w, " + photo.large + " 1254w"}
              src={photo.medium}
              alt={photo.alt}
            />
          </div>
        )}
      </section>
      <section className="fact" id="zwrot" tabIndex={-1}>
        <div>
          <h2>
            {zwrot.od}{" "}
            <span className="amount">
              <span>{prefix}</span> {number}
            </span>{" "}
            {zwrot.co} <span className="limit">{zwrot.granica.replace(" z ", " z\u00a0")}</span>
          </h2>
          <p>{zwrot.karencja}</p>
        </div>
      </section>
      {look && <Layer look={look} />}
    </div>
  );
}
