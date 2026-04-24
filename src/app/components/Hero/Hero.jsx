import styles from "./Hero.module.css";
import Clients from "../Clients/Clients";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h1>
          Make
          <br />
          remote work
        </h1>
        <p>
          Get your team in sync, no matter your location. Streamline processes,
          create team rituals, and watch productivity soar.
        </p>
        <a href="#" className={styles.btnLearn}>
          Learn more
        </a>
        <Clients />
      </div>

      <div className={styles.heroImage}>
        <img
          className={styles.desktopImg}
          src="/images/image-hero-desktop.png"
          alt="Hero desktop"
        />
        <img
          className={styles.mobileImg}
          src="/images/image-hero-mobile.png"
          alt="Hero mobile"
        />
      </div>
    </section>
  );
}
