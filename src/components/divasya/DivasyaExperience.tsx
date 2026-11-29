import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bird,
  BookOpen,
  Compass,
  Feather,
  Flower2,
  Headphones,
  Heart,
  MapPin,
  Music2,
  Sparkles,
  Star,
  WandSparkles,
  X,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import ancientHampi from "@/assets/hampi.jpg";
import ancientKonark from "@/assets/konark.jpg";
import ancientBrihadisvara from "@/assets/brihadisvara.jpg";
import ancientMahabalipuram from "@/assets/mahabalipuram.jpg";
import ancientKhajuraho from "@/assets/khajuraho.jpg";
import ancientPattadakal from "@/assets/pattadakal.jpg";
import krishnaDialogue from "@/assets/krishna-dialogue.jpg";
import krishnaFluteFilm from "@/assets/krishna-flute.mp4";
import kurukshetra from "@/assets/kurukshetra-world.jpg";
import vrindavan from "@/assets/vrindavan-world.jpg";

type Screen = "welcome" | "home" | "mahabharata" | "story" | "ancient-india";
type StoryChapter = "courage" | "gita" | "cosmic";
type StoryAnswer = "steady" | "kind";

type Portal = {
  title: string;
  hint: string;
  icon: LucideIcon;
  destination: Screen | "moru" | "garden";
};

const portals: Portal[] = [
  { title: "Enter the Mahabharata", hint: "A story of courage", icon: BookOpen, destination: "mahabharata" },
  { title: "Krishna’s Wisdom", hint: "Small truths, big hearts", icon: Sparkles, destination: "story" },
  { title: "Play with Moru", hint: "A feather-sized surprise", icon: Feather, destination: "moru" },
  { title: "Explore Ancient India", hint: "Six worlds to discover", icon: Compass, destination: "ancient-india" },
  { title: "Story Time", hint: "Come a little closer", icon: Headphones, destination: "story" },
  { title: "Creative Garden", hint: "Make something wonderful", icon: Flower2, destination: "garden" },
];

const chapters: Array<{ id: StoryChapter; number: string; title: string; note: string }> = [
  { id: "courage", number: "01", title: "A warrior’s question", note: "Arjuna pauses before the great choice." },
  { id: "gita", number: "02", title: "Wisdom on the chariot", note: "Krishna shares a steady way forward." },
  { id: "cosmic", number: "03", title: "The cosmic vision", note: "A glimpse of wonder beyond the stars." },
];

const destinations = [
  {
    id: "hampi",
    name: "Hampi",
    region: "Karnataka",
    image: ancientHampi,
    landmark: "Vijaya Vittala Temple",
    note: "Stone chariots, quiet rivers, and boulder hills in a golden glow.",
    detail: "The carved stone chariot still seems ready to begin a journey.",
  },
  {
    id: "konark",
    name: "Konark",
    region: "Odisha",
    image: ancientKonark,
    landmark: "Sun Temple",
    note: "Follow the light to the temple built like the Sun’s great chariot.",
    detail: "The famous stone wheel is a beautiful window into the temple’s story.",
  },
  {
    id: "brihadisvara",
    name: "Brihadisvara",
    region: "Tamil Nadu",
    image: ancientBrihadisvara,
    landmark: "Brihadisvara Temple",
    note: "A monumental temple rises into a quiet, rose-gold morning.",
    detail: "Its towering vimana has watched over Thanjavur for more than a thousand years.",
  },
  {
    id: "mahabalipuram",
    name: "Mahabalipuram",
    region: "Tamil Nadu",
    image: ancientMahabalipuram,
    landmark: "Shore Temple",
    note: "Stone stories meet the sea along a bright blue coastline.",
    detail: "Here, waves and weather have been the temple’s companions for centuries.",
  },
  {
    id: "khajuraho",
    name: "Khajuraho",
    region: "Madhya Pradesh",
    image: ancientKhajuraho,
    landmark: "Western Group of Temples",
    note: "Wander among carved stone towers and gardens touched by dawn.",
    detail: "Thousands of delicate carvings turn the sandstone into a storybook.",
  },
  {
    id: "pattadakal",
    name: "Pattadakal",
    region: "Karnataka",
    image: ancientPattadakal,
    landmark: "Pattadakal Temple Complex",
    note: "A peaceful temple town where many architectural ideas meet.",
    detail: "The group of temples shows how builders shared and blended their ideas.",
  },
];

const storyLines: Record<Exclude<StoryChapter, "cosmic">, { eyebrow: string; question: string; first: string; second: string }> = {
  courage: {
    eyebrow: "A MOMENT TO PAUSE",
    question: "What helps a brave heart take its next step?",
    first: "A steady breath and a little courage.",
    second: "A kind thought, shared with someone.",
  },
  gita: {
    eyebrow: "A KIND WORD FROM KRISHNA",
    question: "When your thoughts feel busy, what could you try first?",
    first: "Listen quietly to what feels right.",
    second: "Ask a friend for a little help.",
  },
};

function SceneBackdrop({
  image,
  video,
  imageClassName = "",
}: {
  image: string;
  video?: string;
  imageClassName?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotionPreference = () => {
      if (motionPreference.matches) {
        element.pause();
      } else {
        void element.play().catch(() => undefined);
      }
    };

    syncMotionPreference();
    motionPreference.addEventListener("change", syncMotionPreference);
    return () => motionPreference.removeEventListener("change", syncMotionPreference);
  }, [video]);

  return (
    <div className="world-backdrop" aria-hidden="true">
      <img className={`world-backdrop__image ${imageClassName}`} src={image} alt="" />
      {video && !videoFailed ? (
        <video
          ref={videoRef}
          className="world-backdrop__video"
          src={video}
          poster={image}
          muted
          autoPlay
          loop
          playsInline
          preload="metadata"
          onError={() => setVideoFailed(true)}
        />
      ) : null}
    </div>
  );
}

function FallingPetals() {
  return (
    <div className="petal-field" aria-hidden="true">
      <span className="petal" />
      <span className="petal" />
      <span className="petal" />
      <span className="petal" />
      <span className="petal" />
      <span className="petal" />
      <span className="petal" />
    </div>
  );
}

function FluteButton({ onClick }: { onClick: () => void }) {
  return (
    <Button
      type="button"
      variant="secondary"
      size="icon"
      className="flute-button"
      title="Release a little melody"
      aria-label="Release a little melody"
      onClick={onClick}
    >
      <svg viewBox="0 0 68 26" className="flute-button__art" aria-hidden="true">
        <path d="M5 18.5 58 7.5" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
        <path d="m57.5 7.6 5.7-1.1-1.7 5.2" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="22" cy="15.1" r="1.25" fill="currentColor" />
        <circle cx="31" cy="13.2" r="1.25" fill="currentColor" />
        <circle cx="40" cy="11.3" r="1.25" fill="currentColor" />
        <circle cx="49" cy="9.5" r="1.25" fill="currentColor" />
      </svg>
    </Button>
  );
}

function WorldHeader({
  onHome,
  onBack,
  onFlute,
}: {
  onHome: () => void;
  onBack?: () => void;
  onFlute: () => void;
}) {
  return (
    <header className="world-header">
      <div className="world-header__left">
        {onBack ? (
          <Button type="button" variant="ghost" size="icon" className="header-icon" aria-label="Back to Vrindavan" onClick={onBack}>
            <ArrowLeft aria-hidden="true" />
          </Button>
        ) : null}
        <Button type="button" variant="ghost" className="wordmark" onClick={onHome} aria-label="Go to the Divasya Kids home">
          <span className="wordmark__seal" aria-hidden="true">द</span>
          <span className="wordmark__name">Divasya <span>Kids</span></span>
        </Button>
      </div>
      <div className="world-header__right">
        <span className="header-whisper"><Sparkles size={14} aria-hidden="true" /> A little wonder awaits</span>
        <FluteButton onClick={onFlute} />
      </div>
    </header>
  );
}

function PetalBurst({ active }: { active: boolean }) {
  if (!active) return null;

  return (
    <div className="melody-burst" aria-hidden="true">
      <span>♪</span>
      <span>♫</span>
      <span>✦</span>
      <span>♪</span>
      <span>✧</span>
    </div>
  );
}

function WorldButton({
  children,
  onClick,
  className = "",
  variant = "default",
}: {
  children: React.ReactNode;
  onClick: () => void;
  className?: string;
  variant?: "default" | "secondary" | "outline" | "ghost";
}) {
  return (
    <Button type="button" variant={variant} className={`world-button ${className}`} onClick={onClick}>
      {children}
    </Button>
  );
}

function WelcomeScreen({ onEnter, onHome, onFlute, fluteActive }: {
  onEnter: () => void;
  onHome: () => void;
  onFlute: () => void;
  fluteActive: boolean;
}) {
  return (
    <main className="world-stage world-stage--welcome">
      <SceneBackdrop image={vrindavan} video={krishnaFluteFilm} />
      <FallingPetals />
      <PetalBurst active={fluteActive} />
      <WorldHeader onHome={onHome} onFlute={onFlute} />
      <section className="welcome-copy" aria-labelledby="welcome-title">
        <p className="world-eyebrow"><span className="eyebrow-flower" aria-hidden="true">✿</span> A STORYBOOK WORLD FOR YOU</p>
        <h1 id="welcome-title">Namaste, <em>Little Explorer!</em></h1>
        <p className="welcome-copy__subheading">A magical world of stories and adventures awaits.</p>
        <WorldButton className="welcome-enter" onClick={onEnter}>
          Step into Vrindavan <ArrowRight size={18} aria-hidden="true" />
        </WorldButton>
        <div className="welcome-note"><span>Stories beneath the kadamba tree</span><span className="welcome-note__dot" /> <span>Made for curious hearts</span></div>
      </section>
      <div className="welcome-caption" aria-hidden="true"><span>VRINDAVAN</span><span className="welcome-caption__line" /><span>WHERE THE SONG BEGINS</span></div>
    </main>
  );
}

function PortalDock({ onPortal }: { onPortal: (destination: Portal["destination"]) => void }) {
  return (
    <nav className="portal-dock" aria-label="Explore Divasya Kids">
      <div className="portal-dock__heading">
        <span>Choose your next little adventure</span>
        <span className="portal-dock__ornament" aria-hidden="true">✦</span>
      </div>
      <div className="portal-row">
        {portals.map(({ title, hint, icon: Icon, destination }) => (
          <Button key={title} type="button" variant="ghost" className="portal" onClick={() => onPortal(destination)}>
            <span className="portal__orb"><Icon strokeWidth={1.6} aria-hidden="true" /></span>
            <span className="portal__text"><span className="portal__title">{title}</span><span className="portal__hint">{hint}</span></span>
            <ArrowRight className="portal__arrow" size={15} aria-hidden="true" />
          </Button>
        ))}
      </div>
    </nav>
  );
}

function HomeScreen({
  onHome,
  onFlute,
  fluteActive,
  moruCelebrating,
  onPortal,
}: {
  onHome: () => void;
  onFlute: () => void;
  fluteActive: boolean;
  moruCelebrating: boolean;
  onPortal: (destination: Portal["destination"]) => void;
}) {
  return (
    <main className="world-stage world-stage--home">
      <SceneBackdrop image={vrindavan} video={krishnaFluteFilm} />
      <FallingPetals />
      <PetalBurst active={fluteActive} />
      <WorldHeader onHome={onHome} onFlute={onFlute} />
      <section className="home-copy" aria-labelledby="home-title">
        <p className="world-eyebrow"><span className="eyebrow-flower" aria-hidden="true">✿</span> YOUR WORLD OF WONDER</p>
        <h1 id="home-title">Namaste, <em>Little Explorer!</em></h1>
        <p className="home-copy__subheading">A magical world of stories and adventures awaits.</p>
        <div className="home-copy__byline"><span className="home-copy__sparkle"><Star size={15} fill="currentColor" aria-hidden="true" /></span>Follow the music. Find the magic.</div>
      </section>
      <div className={`moru-whisper ${moruCelebrating ? "moru-whisper--active" : ""}`} aria-live="polite">
        <span className="moru-whisper__seal"><Bird size={20} aria-hidden="true" /></span>
        <span>{moruCelebrating ? "Moru found a shining feather!" : "Moru is here for an adventure"}</span>
        {moruCelebrating ? <Sparkles size={15} aria-hidden="true" /> : null}
      </div>
      <PortalDock onPortal={onPortal} />
    </main>
  );
}

function ChapterTrail({ selected, onSelect }: { selected: StoryChapter; onSelect: (chapter: StoryChapter) => void }) {
  return (
    <nav className="chapter-trail" aria-label="Choose a Mahabharata story moment">
      {chapters.map((chapter, index) => (
        <Button
          key={chapter.id}
          type="button"
          variant="ghost"
          className={`chapter-stop ${selected === chapter.id ? "chapter-stop--active" : ""}`}
          aria-pressed={selected === chapter.id}
          onClick={() => onSelect(chapter.id)}
        >
          <span className="chapter-stop__number">{chapter.number}</span>
          <span className="chapter-stop__copy"><span>{chapter.title}</span><small>{index === 0 ? "THE FIRST MOMENT" : index === 1 ? "A GENTLE TEACHING" : "A CELESTIAL WONDER"}</small></span>
        </Button>
      ))}
    </nav>
  );
}

function MahabharataScreen({
  onHome,
  onFlute,
  selectedChapter,
  onSelectChapter,
  onBegin,
}: {
  onHome: () => void;
  onFlute: () => void;
  selectedChapter: StoryChapter;
  onSelectChapter: (chapter: StoryChapter) => void;
  onBegin: () => void;
}) {
  const chapter = chapters.find((item) => item.id === selectedChapter) ?? chapters[0];
  if (!chapter) return null;

  return (
    <main className="world-stage world-stage--mahabharata">
      <SceneBackdrop image={kurukshetra} imageClassName="world-backdrop__image--battle" />
      <FallingPetals />
      <WorldHeader onHome={onHome} onBack={onHome} onFlute={onFlute} />
      <section className="epic-copy" aria-labelledby="epic-title">
        <p className="world-eyebrow"><span className="eyebrow-flower" aria-hidden="true">✦</span> THE GITA · A STORY OF COURAGE</p>
        <h1 id="epic-title">Before the <em>first step.</em></h1>
        <p className="epic-copy__subheading">At the edge of a great choice, Arjuna finds Krishna beside him.</p>
        <div className="chapter-preview" aria-live="polite">
          <span className="chapter-preview__number">{chapter.number}</span>
          <span className="chapter-preview__copy"><strong>{chapter.title}</strong><span>{chapter.note}</span></span>
        </div>
        <WorldButton className="epic-enter" onClick={onBegin}>
          Enter this story <ArrowRight size={18} aria-hidden="true" />
        </WorldButton>
      </section>
      <ChapterTrail selected={selectedChapter} onSelect={onSelectChapter} />
      <div className="epic-caption" aria-hidden="true"><span>KURUKSHETRA</span><span> · </span><span>A MOMENT OF STILLNESS</span></div>
    </main>
  );
}

function StoryProgress({ active, cosmic }: { active: number; cosmic: boolean }) {
  return (
    <div className={`story-progress ${cosmic ? "story-progress--light" : ""}`} aria-label={cosmic ? "Cosmic story moment" : `Story moment ${active} of 2`}>
      <span className={active === 0 && !cosmic ? "is-current" : "is-done"} />
      <span className={active === 1 ? "is-current" : cosmic ? "is-current" : ""} />
      <span className={cosmic ? "is-current" : ""} />
      <span className="story-progress__label">{cosmic ? "A LITTLE COSMIC WONDER" : active === 0 ? "A QUESTION TO EXPLORE" : "WISDOM TO CARRY WITH YOU"}</span>
    </div>
  );
}

function StoryScreen({
  onHome,
  onFlute,
  chapter,
  onChapter,
  answer,
  onAnswer,
  onCosmic,
  onReset,
}: {
  onHome: () => void;
  onFlute: () => void;
  chapter: StoryChapter;
  onChapter: (chapter: StoryChapter) => void;
  answer: StoryAnswer | null;
  onAnswer: (answer: StoryAnswer) => void;
  onCosmic: () => void;
  onReset: () => void;
}) {
  const cosmic = chapter === "cosmic";
  const copy = cosmic ? null : storyLines[chapter];

  return (
    <main className={`world-stage world-stage--story ${cosmic ? "world-stage--cosmic" : ""}`}>
      <SceneBackdrop image={cosmic ? kurukshetra : krishnaDialogue} imageClassName="world-backdrop__image--dialogue" />
      {cosmic ? <div className="cosmic-sky" aria-hidden="true"><span /><span /><span /><span /><span /><span /><i /><i /></div> : null}
      <FallingPetals />
      <WorldHeader onHome={onHome} onBack={onHome} onFlute={onFlute} />
      <section className={`dialogue-copy ${cosmic ? "dialogue-copy--cosmic" : ""}`} aria-labelledby="dialogue-title">
        <p className="world-eyebrow"><span className="eyebrow-flower" aria-hidden="true">✧</span> {cosmic ? "A GENTLE GLIMPSE OF THE INFINITE" : copy?.eyebrow}</p>
        <h1 id="dialogue-title">{cosmic ? <>The universe is <em>full of wonder.</em></> : <>A little courage.<br /><em>A kinder world.</em></>}</h1>
        <div className="dialogue-panel" aria-live="polite">
          {cosmic ? (
            <>
              <span className="dialogue-panel__speaker">KRISHNA’S WISDOM</span>
              <p>Every star belongs to a sky much bigger than itself. And every kind choice adds a little light to our world.</p>
            </>
          ) : answer ? (
            <>
              <span className="dialogue-panel__speaker">KRISHNA SMILES</span>
              <p>{answer === "steady" ? "A steady breath can help a brave heart shine. One thoughtful step is more than enough." : "Kindness can make even a difficult path feel gentler. Your caring heart is already a wonderful start."}</p>
              <span className="dialogue-panel__answer"><Heart size={14} fill="currentColor" aria-hidden="true" /> {answer === "steady" ? "A steady heart" : "A kind heart"}</span>
            </>
          ) : (
            <>
              <span className="dialogue-panel__speaker">KRISHNA ASKS</span>
              <p>{copy?.question}</p>
            </>
          )}
        </div>
        {!cosmic && !answer ? (
          <div className="story-choices" role="group" aria-label="Choose how you would help Arjuna">
            <WorldButton variant="outline" className="story-choice" onClick={() => onAnswer("steady")}>
              <span className="story-choice__icon"><Sparkles size={17} aria-hidden="true" /></span>{copy?.first}
            </WorldButton>
            <WorldButton variant="outline" className="story-choice" onClick={() => onAnswer("kind")}>
              <span className="story-choice__icon"><Heart size={17} aria-hidden="true" /></span>{copy?.second}
            </WorldButton>
          </div>
        ) : null}
        {cosmic ? (
          <div className="story-actions">
            <WorldButton className="story-continue" onClick={onReset}>Return to Krishna’s story <ArrowRight size={18} aria-hidden="true" /></WorldButton>
          </div>
        ) : answer ? (
          <div className="story-actions">
            <WorldButton className="story-continue" onClick={onCosmic}>See the cosmic wonder <Sparkles size={17} aria-hidden="true" /></WorldButton>
            <Button type="button" variant="ghost" className="story-return" onClick={() => onChapter("courage")}>Choose again</Button>
          </div>
        ) : null}
        <StoryProgress active={answer ? 1 : 0} cosmic={cosmic} />
      </section>
      {!cosmic ? <div className="dialogue-scene-caption" aria-hidden="true">A MOMENT OF WISDOM <span>·</span> THE BHAGAVAD GITA</div> : null}
    </main>
  );
}

function DestinationTrail({
  selected,
  onSelect,
}: {
  selected: number;
  onSelect: (index: number) => void;
}) {
  return (
    <nav className="destination-trail" aria-label="Choose an ancient Indian landmark">
      {destinations.map((destination, index) => (
        <Button
          key={destination.id}
          type="button"
          variant="ghost"
          className={`destination-stop ${index === selected ? "destination-stop--active" : ""}`}
          aria-pressed={index === selected}
          onClick={() => onSelect(index)}
        >
          <span className="destination-stop__number">0{index + 1}</span><span>{destination.name}</span>
        </Button>
      ))}
    </nav>
  );
}

function AncientIndiaScreen({
  onHome,
  onFlute,
  selected,
  onSelect,
}: {
  onHome: () => void;
  onFlute: () => void;
  selected: number;
  onSelect: (index: number) => void;
}) {
  const [showDetail, setShowDetail] = useState(false);
  const destination = destinations[selected] ?? destinations[0];
  if (!destination) return null;

  return (
    <main className="world-stage world-stage--ancient">
      <SceneBackdrop key={destination.id} image={destination.image} imageClassName="world-backdrop__image--landmark" />
      <FallingPetals />
      <WorldHeader onHome={onHome} onBack={onHome} onFlute={onFlute} />
      <section className="landmark-copy" aria-labelledby="landmark-title">
        <p className="world-eyebrow"><span className="eyebrow-flower" aria-hidden="true">✧</span> JOURNEY THROUGH ANCIENT INDIA</p>
        <h1 id="landmark-title">Discover <em>{destination.name}.</em></h1>
        <p className="landmark-copy__region">{destination.landmark}<span>·</span>{destination.region}</p>
        <p className="landmark-copy__note">{destination.note}</p>
        <div className="landmark-actions">
          <WorldButton variant="outline" className="landmark-hotspot" onClick={() => setShowDetail((visible) => !visible)}>
            <MapPin size={17} aria-hidden="true" /> {showDetail ? "Close the story" : "Find a story here"}
          </WorldButton>
          <span className="landmark-count">WORLD 0{selected + 1} <span>OF 06</span></span>
        </div>
        {showDetail ? <p className="landmark-fact" role="status">{destination.detail}</p> : null}
      </section>
      <DestinationTrail selected={selected} onSelect={(index) => { onSelect(index); setShowDetail(false); }} />
      <div className="landmark-caption" aria-hidden="true"><span>ANCIENT INDIA</span><span> · </span><span>ONE WORLD AT A TIME</span></div>
    </main>
  );
}

function CreativeGarden({
  onClose,
  tone,
  onTone,
}: {
  onClose: () => void;
  tone: "peacock" | "saffron" | "rose";
  onTone: (tone: "peacock" | "saffron" | "rose") => void;
}) {
  const colorChoices: Array<{ id: "peacock" | "saffron" | "rose"; label: string }> = [
    { id: "peacock", label: "Peacock teal" },
    { id: "saffron", label: "Saffron gold" },
    { id: "rose", label: "Lotus rose" },
  ];

  return (
    <div className="garden-scrim" role="presentation" onClick={onClose}>
      <section className="garden-dialog" role="dialog" aria-modal="true" aria-labelledby="garden-title" onClick={(event) => event.stopPropagation()}>
        <div className="garden-dialog__header">
          <div>
            <p className="world-eyebrow">A LITTLE CREATIVE GARDEN</p>
            <h2 id="garden-title">Make a rangoli bloom.</h2>
          </div>
          <Button type="button" variant="ghost" size="icon" className="header-icon" aria-label="Close the creative garden" onClick={onClose}><X aria-hidden="true" /></Button>
        </div>
        <div className="garden-making-space">
          <div className={`rangoli rangoli--${tone}`} aria-label={`${colorChoices.find((choice) => choice.id === tone)?.label} rangoli preview`}>
            <span /><span /><span /><span /><span /><span /><i />
          </div>
          <span className="garden-making-space__star garden-making-space__star--one" aria-hidden="true">✦</span>
          <span className="garden-making-space__star garden-making-space__star--two" aria-hidden="true">✧</span>
        </div>
        <div className="garden-palette" role="group" aria-label="Choose a rangoli colour">
          {colorChoices.map((choice) => (
            <Button key={choice.id} type="button" variant="outline" className={`garden-swatch garden-swatch--${choice.id}`} aria-pressed={tone === choice.id} onClick={() => onTone(choice.id)}>
              <span className="garden-swatch__dot" aria-hidden="true" /> {choice.label}
            </Button>
          ))}
        </div>
        <p className="garden-prompt">Choose a colour and watch the flower glow.</p>
      </section>
    </div>
  );
}

export function DivasyaExperience() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [storyChapter, setStoryChapter] = useState<StoryChapter>("courage");
  const [storyAnswer, setStoryAnswer] = useState<StoryAnswer | null>(null);
  const [selectedDestination, setSelectedDestination] = useState(0);
  const [moruCelebrating, setMoruCelebrating] = useState(false);
  const [fluteActive, setFluteActive] = useState(false);
  const [gardenOpen, setGardenOpen] = useState(false);
  const [rangoliTone, setRangoliTone] = useState<"peacock" | "saffron" | "rose">("peacock");
  const fluteTimer = useRef<number | null>(null);
  const moruTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (fluteTimer.current !== null) window.clearTimeout(fluteTimer.current);
    if (moruTimer.current !== null) window.clearTimeout(moruTimer.current);
  }, []);

  const releaseMelody = () => {
    if (fluteTimer.current !== null) window.clearTimeout(fluteTimer.current);
    setFluteActive(true);
    fluteTimer.current = window.setTimeout(() => setFluteActive(false), 1550);
  };

  const inviteMoru = () => {
    if (moruTimer.current !== null) window.clearTimeout(moruTimer.current);
    setMoruCelebrating(true);
    moruTimer.current = window.setTimeout(() => setMoruCelebrating(false), 2700);
  };

  const beginStory = (chapter: StoryChapter) => {
    setStoryChapter(chapter);
    setStoryAnswer(null);
    setScreen("story");
  };

  const choosePortal = (destination: Portal["destination"]) => {
    if (destination === "moru") {
      inviteMoru();
      return;
    }
    if (destination === "garden") {
      setGardenOpen(true);
      return;
    }
    if (destination === "story") {
      beginStory("gita");
      return;
    }
    setScreen(destination);
  };

  return (
    <div className="divasya-app">
      {screen === "welcome" ? <WelcomeScreen onEnter={() => setScreen("home")} onHome={() => setScreen("home")} onFlute={releaseMelody} fluteActive={fluteActive} /> : null}
      {screen === "home" ? <HomeScreen onHome={() => setScreen("home")} onFlute={releaseMelody} fluteActive={fluteActive} moruCelebrating={moruCelebrating} onPortal={choosePortal} /> : null}
      {screen === "mahabharata" ? (
        <MahabharataScreen
          onHome={() => setScreen("home")}
          onFlute={releaseMelody}
          selectedChapter={storyChapter}
          onSelectChapter={setStoryChapter}
          onBegin={() => beginStory(storyChapter)}
        />
      ) : null}
      {screen === "story" ? (
        <StoryScreen
          onHome={() => setScreen("home")}
          onFlute={releaseMelody}
          chapter={storyChapter}
          onChapter={setStoryChapter}
          answer={storyAnswer}
          onAnswer={setStoryAnswer}
          onCosmic={() => { setStoryChapter("cosmic"); setStoryAnswer(null); }}
          onReset={() => beginStory("gita")}
        />
      ) : null}
      {screen === "ancient-india" ? (
        <AncientIndiaScreen
          onHome={() => setScreen("home")}
          onFlute={releaseMelody}
          selected={selectedDestination}
          onSelect={setSelectedDestination}
        />
      ) : null}
      {gardenOpen ? <CreativeGarden onClose={() => setGardenOpen(false)} tone={rangoliTone} onTone={setRangoliTone} /> : null}
    </div>
  );
}