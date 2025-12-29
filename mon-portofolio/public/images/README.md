# Dossier Images

## Comment ajouter vos images :

### 1. Photo de profil
Placez votre photo de profil ici :
- `images/profile.jpg` ou `images/profile.png`

### 2. Images de projets
Placez vos captures d'écran de projets dans :
- `images/projects/project1.jpg`
- `images/projects/project2.jpg`
- `images/projects/project3.jpg`

### 3. Utilisation dans le code

Avec le composant Image de Next.js :
```tsx
import Image from "next/image";

<Image
  src="/images/profile.jpg"
  alt="Photo de profil"
  width={200}
  height={200}
/>
```

Avec la balise HTML img standard :
```tsx
<img src="/images/profile.jpg" alt="Photo de profil" />
```

## Formats recommandés :
- JPG/JPEG : pour les photos
- PNG : pour les images avec transparence
- SVG : pour les icônes et illustrations
- WebP : pour une meilleure compression

## Tailles recommandées :
- Photo de profil : 400x400px minimum
- Images de projets : 800x500px minimum
