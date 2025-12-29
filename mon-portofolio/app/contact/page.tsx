import Navigation from "../components/Navigation";
import styles from "./page.module.css";

export default function Contact() {
  return (
    <div className={styles.page}>
      <Navigation />
      
      <main className={styles.main}>
        <div className={styles.container}>
          <h1 className={styles.title}>Contactez-moi</h1>
          <p className={styles.subtitle}>
            N'hésitez pas à me contacter pour discuter de vos projets
          </p>
          
          <form className={styles.form}>
            <div className={styles.formGroup}>
              <label htmlFor="nom" className={styles.label}>
                Nom
              </label>
              <input
                type="text"
                id="nom"
                name="nom"
                className={styles.input}
                placeholder="Votre nom"
              />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className={styles.input}
                placeholder="votre@email.com"
              />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="sujet" className={styles.label}>
                Sujet
              </label>
              <input
                type="text"
                id="sujet"
                name="sujet"
                className={styles.input}
                placeholder="Sujet de votre message"
              />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="message" className={styles.label}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                className={styles.textarea}
                placeholder="Votre message..."
              ></textarea>
            </div>
            
            <button type="submit" className={styles.button}>
              Envoyer le message
            </button>
          </form>
          
          <div className={styles.divider}>
            <h2 className={styles.contactTitle}>
              Autres moyens de contact
            </h2>
            <div className={styles.contactInfo}>
              <p>📧 Email : contact@exemple.com</p>
              <p>💼 LinkedIn : linkedin.com/in/votre-profil</p>
              <p>🐙 GitHub : github.com/votre-username</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
