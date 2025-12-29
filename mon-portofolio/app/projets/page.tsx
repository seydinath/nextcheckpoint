import Navigation from "../components/Navigation";
import ProjectCard from "../components/ProjectCard";
import styles from "./page.module.css";

export default function Projets() {
  const projets = [
    {
      id: 1,
      titre: "Application E-commerce",
      description: "Une plateforme de vente en ligne complète avec panier d'achat et paiement sécurisé.",
      technologies: ["Next.js", "TypeScript", "Stripe"],
      image: "/images/projects/project1.jpg",
    },
    {
      id: 2,
      titre: "Dashboard Analytics",
      description: "Un tableau de bord interactif pour visualiser des données en temps réel.",
      technologies: ["React", "Chart.js", "Node.js"],
      image: "/images/projects/project2.jpg",
    },
    {
      id: 3,
      titre: "Blog Personnel",
      description: "Un blog moderne avec système de commentaires et gestion de contenu.",
      technologies: ["Next.js", "Markdown", "Tailwind CSS"],
      image: "/images/projects/project3.jpg",
    },
  ];

  return (
    <div className={styles.page}>
      <Navigation />
      
      <main className={styles.main}>
        <div className={styles.container}>
          <h1 className={styles.title}>Mes Projets</h1>
          <p className={styles.subtitle}>
            Découvrez quelques-uns de mes projets récents et les technologies utilisées
          </p>
          
          <div className={styles.projectsGrid}>
            {projets.map((projet) => (
              <ProjectCard
                key={projet.id}
                titre={projet.titre}
                description={projet.description}
                technologies={projet.technologies}
                image={projet.image}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
