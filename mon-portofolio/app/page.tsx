import Link from "next/link";
import Navigation from "./components/Navigation";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <Navigation />
      
      <main className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>
            Bienvenue sur mon Portfolio
          </h1>
          <p className={styles.subtitle}>
            Développeur passionné par la création d'applications web modernes et performantes.
            Découvrez mes projets et n'hésitez pas à me contacter pour toute collaboration.
          </p>
          <div className={styles.buttonGroup}>
            <Link href="/projets" className={styles.primaryButton}>
              Voir mes projets
            </Link>
            <Link href="/contact" className={styles.secondaryButton}>
              Me contacter
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
