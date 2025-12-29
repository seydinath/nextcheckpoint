import Image from "next/image";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  titre: string;
  description: string;
  technologies: string[];
  image: string;
}

export default function ProjectCard({
  titre,
  description,
  technologies,
  image,
}: ProjectCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={image}
          alt={titre}
          width={400}
          height={250}
          className={styles.image}
        />
      </div>
      <div className={styles.content}>
        <h2 className={styles.title}>{titre}</h2>
        <p className={styles.description}>{description}</p>
        <div className={styles.technologies}>
          {technologies.map((tech) => (
            <span key={tech} className={styles.tech}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
