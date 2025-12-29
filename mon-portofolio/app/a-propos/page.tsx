import Image from "next/image";
import Navigation from "../components/Navigation";
import styles from "./page.module.css";

export default function APropos() {
  return (
    <div className={styles.page}>
      <Navigation />
      
      <main className={styles.main}>
        <div className={styles.container}>
          <h1 className={styles.title}>À propos de moi</h1>
          <p className={styles.subtitle}>
            Développeur web passionné et créatif
          </p>
          
          <div className={styles.content}>
            <section className={styles.section}>
              <div className={styles.profileSection}>
                <div className={styles.profileImage}>
                  <Image
                    src="/images/profile.jpg"
                    alt="Photo de profil"
                    width={200}
                    height={200}
                    style={{ borderRadius: "0.75rem" }}
                  />
                </div>
                <div className={styles.profileContent}>
                  <p className={styles.text}>
                    Bonjour ! Je suis un développeur web passionné par la création d'applications
                    modernes et performantes. Mon parcours m'a permis d'acquérir une expertise
                    solide dans le développement frontend et backend.
                  </p>
                  <p className={styles.text}>
                    J'aime relever de nouveaux défis et apprendre constamment de nouvelles
                    technologies pour créer des expériences utilisateur exceptionnelles.
                  </p>
                </div>
              </div>
            </section>
            
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Compétences</h2>
              <div className={styles.skillsGrid}>
                <div className={styles.skillCard}>
                  <h3 className={styles.skillTitle}>Frontend</h3>
                  <ul className={styles.skillList}>
                    <li>React / Next.js</li>
                    <li>TypeScript</li>
                    <li>Tailwind CSS</li>
                    <li>CSS Modules</li>
                  </ul>
                </div>
                
                <div className={styles.skillCard}>
                  <h3 className={styles.skillTitle}>Backend</h3>
                  <ul className={styles.skillList}>
                    <li>Node.js</li>
                    <li>API REST</li>
                    <li>Bases de données</li>
                    <li>Authentication</li>
                  </ul>
                </div>
              </div>
            </section>
            
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Expérience</h2>
              <p className={styles.text}>
                Au fil des années, j'ai travaillé sur divers projets qui m'ont permis de
                développer mes compétences et d'apprendre de nouvelles technologies.
                Je suis toujours à la recherche de nouveaux défis et d'opportunités
                pour grandir professionnellement.
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
