export const email = "chalanashehara19@gmail.com";
export const github = "https://github.com/Chalana-98";
export const linkedin = "https://www.linkedin.com/in/chalana-shehara/";
export const resume = "https://drive.google.com/file/d/1Q13hgVR0essG4vWY1jVOM4I4SSSJmGKj/view?usp=drive_link";

export const projects = [
  {
    title: "Construction Tracker",
    description: "ConstructFlow ERP brings schedules, field logs and billing together so contractors can compare site progress with project costs.",
    tech: ["React", "ASP.NET Core", "TypeScript"],
    image: "/constructflow.webp",
    alt: "ConstructFlow ERP landing page with a guided project preview",
    url: "https://construction-tracker-landing.vercel.app/",
    action: "Visit product site",
  },
  {
    title: "HireLens AI",
    description: "Recruiters can search résumés by meaning rather than exact keywords, compare candidate matches and prepare interview questions.",
    tech: ["Next.js", ".NET 8", "OpenAI", "Vector search"],
    image: "/hirelens.webp",
    alt: "HireLens AI recruitment site showing matching and candidate analysis features",
    url: "https://hire-lens-ai-sand.vercel.app/",
    action: "Visit product site",
  },
  {
    title: "Sinhala Song Classifier",
    description: "For my final-year research, I trained a random forest model to classify Sinhala songs by the metaphors in their lyrics. I used TF-IDF to turn the text into numerical features.",
    tech: ["Machine learning", "Python", "scikit-learn", "NLTK"],
    image: "/song-classifier.svg",
    alt: "Illustration of the classification process from song lyrics to metaphor labels",
    url: `${github}/Songs_Classify_Model`,
    action: "View research code",
  },
  {
    title: "Sri Go",
    description: "A mobile travel guide that helps visitors explore Sri Lanka, find nearby places of interest and locate their next stop on a map.",
    tech: ["Flutter", "Dart", "Firebase", "Google Maps"],
    image: "/sri-go.webp",
    alt: "Sri Go sign-in, travel guide and map screens",
    url: `${github}/Sri_Go`,
    action: "View source",
  },
];
