import kurukshetra from "@/assets/kurukshetra-world.jpg";
import vrindavan from "@/assets/vrindavan-world.jpg";
import temple from "@/assets/meenakshi-temple.jpg";
import dialogue from "@/assets/krishna-dialogue.jpg";

export type AdventureDestination = "mahabharata" | "games" | "ancient-india" | "stories" | "garden";
export type MotionTheme = "wisdom" | "feather" | "temple" | "story" | "lotus";

export const divasyaAdventures: Array<{
  id: MotionTheme;
  title: string;
  subtitle: string;
  label: string;
  image: string;
  destination: AdventureDestination;
}> = [
  { id: "wisdom", title: "Bhagavad Gita", subtitle: "Krishna’s wisdom · 18 chapters", label: "THE JOURNEY WITHIN", image: kurukshetra, destination: "mahabharata" },
  { id: "feather", title: "Play with Moru", subtitle: "A meadow of little challenges", label: "PLAY & DISCOVER", image: vrindavan, destination: "games" },
  { id: "temple", title: "Ancient India", subtitle: "Ten extraordinary temple worlds", label: "WORLDS OF WONDER", image: temple, destination: "ancient-india" },
  { id: "story", title: "Story Time", subtitle: "Once upon a time, with Krishna…", label: "TALES TO TREASURE", image: dialogue, destination: "stories" },
  { id: "lotus", title: "Creative Garden", subtitle: "Let your imagination bloom", label: "MAKE A LITTLE MAGIC", image: vrindavan, destination: "garden" },
];