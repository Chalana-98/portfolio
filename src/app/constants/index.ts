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
    description: "Recruiters can search resumes by meaning rather than exact keywords, compare candidate matches and prepare interview questions.",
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
    title: "Tiny Care",
    description: "I built an offline companion to Sri Lanka’s child health record. Parents can track each child’s growth, vaccinations, nutrition and clinic visits in English, Sinhala or Tamil. Records stay encrypted on the device.",
    tech: ["Flutter", "Dart", "Android", "iOS"],
    image: "/tiny-care.webp",
    alt: "Tiny Care’s weight chart, child health dashboard and vaccination history",
    url: `${github}/Tiny_Care`,
    action: "View source",
  },
];
