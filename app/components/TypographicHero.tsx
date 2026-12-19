import Image from "next/image";
import logo from "../../public/Logo JPCreative/Logo minimalista JP Creative em branco.png";
import styles from "./TypographicHero.module.css";

const promise = "Sites, sistemas e apps que colocam seu negócio no próximo nível.";
const words = ["EVOLUA.", "AGORA."] as const;

export function TypographicHero() {
  return (
    <section className={styles.hero} id="inicio" aria-labelledby="hero-title" data-typographic-hero>
      <div className={styles.brand}>
        <Image src={logo} alt="JP Creative" sizes="(max-width: 680px) 155px, 205px" preload />
      </div>
      <div className={styles.center}>
        <h1 className={styles.promise} id="hero-title" aria-label={promise}>
          <span className={styles.mask} aria-hidden="true"><span>Sites, sistemas e apps</span></span>{" "}
          <span className={styles.mask} aria-hidden="true"><span>que colocam seu negócio</span></span>{" "}
          <span className={styles.mask} aria-hidden="true"><span>no <em>próximo nível.</em></span></span>
        </h1>
        <p className={styles.manifesto}>
          <span className={styles.sr}>EVOLUA. AGORA.</span>
          {words.map((word) => (
            <span key={word} aria-hidden="true" className={styles.word}>
              {Array.from(word, (letter, index) => (
                <span key={index} className={styles.letter}><span>{letter}</span></span>
              ))}
            </span>
          ))}
        </p>
      </div>
      <a className={styles.scroll} href="#credibilidade">
        <span>Continue evoluindo</span>
        <svg width="19" height="19" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
          <path fillRule="evenodd" d="M8 1a.5.5 0 0 1 .5.5v11.793l3.146-3.147a.5.5 0 0 1 .708.708l-4 4a.5.5 0 0 1-.708 0l-4-4a.5.5 0 0 1 .708-.708L7.5 13.293V1.5A.5.5 0 0 1 8 1"/>
        </svg>
      </a>
    </section>
  );
}
