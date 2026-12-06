import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Feather,
  Heart,
  Music2,
  RotateCcw,
  Sparkles,
  Star,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import kurukshetra from "@/assets/kurukshetra-world.jpg";
import krishnaDialogue from "@/assets/krishna-dialogue.jpg";
import vrindavan from "@/assets/vrindavan-world.jpg";
import { WorldMotion } from "./WorldMotion";
import {
  canMoveRangoliTile,
  createMemoryDeck,
  divasyaStories,
  gitaChapters,
  isMemoryMatch,
  isRangoliSolved,
  isTrailAnswerCorrect,
  memorySymbols,
  moveRangoliTile,
  shuffleRangoli,
  solvedRangoli,
  trailPuzzles,
  type DivasyaStory,
  type MemoryCard,
  type SlidingTile,
} from "./divasya-content";

type FeatureName = "gita" | "stories" | "games";

function LearningHeader({ onHome, onFlute }: { onHome: () => void; onFlute: () => void }) {
  return (
    <header className="world-header learning-header">
      <div className="world-header__left">
        <Button type="button" variant="ghost" size="icon" className="header-icon" aria-label="Back to Vrindavan" onClick={onHome}>
          <ArrowLeft aria-hidden="true" />
        </Button>
        <Button type="button" variant="ghost" className="wordmark" onClick={onHome} aria-label="Go to the Divasya Kids home">
          <span className="wordmark__seal" aria-hidden="true">द</span>
          <span className="wordmark__name">Divasya <span>Kids</span></span>
        </Button>
      </div>
      <div className="world-header__right">
        <span className="header-whisper"><Sparkles size={14} aria-hidden="true" /> A little wonder awaits</span>
        <Button type="button" variant="secondary" size="icon" className="flute-button" title="Release a little melody" aria-label="Release a little melody" onClick={onFlute}>
          <Music2 aria-hidden="true" />
        </Button>
      </div>
    </header>
  );
}

function FeatureStage({
  feature,
  image,
  onHome,
  onFlute,
  children,
}: {
  feature: FeatureName;
  image: string;
  onHome: () => void;
  onFlute: () => void;
  children: React.ReactNode;
}) {
  return (
    <main className={`world-stage learning-scene learning-scene--${feature}`}>
      <div className="world-backdrop" aria-hidden="true">
        <img className="world-backdrop__image" src={image} alt="" width={1440} height={1024} decoding="async" />
      </div>
      <div className="petal-field" aria-hidden="true"><span className="petal" /><span className="petal" /><span className="petal" /><span className="petal" /><span className="petal" /><span className="petal" /><span className="petal" /></div>
      <WorldMotion theme={feature === "gita" ? "wisdom" : feature === "stories" ? "story" : "feather"} className="scene-motion learning-motion" />
      <LearningHeader onHome={onHome} onFlute={onFlute} />
      {children}
    </main>
  );
}

function FeatureIntro({ eyebrow, title, note }: { eyebrow: string; title: React.ReactNode; note: string }) {
  return (
    <div className="learning-intro">
      <p className="world-eyebrow"><span className="eyebrow-flower" aria-hidden="true">✿</span> {eyebrow}</p>
      <h1>{title}</h1>
      <p className="learning-intro__note">{note}</p>
    </div>
  );
}

export function GitaReaderWorld({
  chapterNumber,
  onChapterChange,
  onHome,
  onFlute,
  onWisdom,
}: {
  chapterNumber: number;
  onChapterChange: (chapterNumber: number) => void;
  onHome: () => void;
  onFlute: () => void;
  onWisdom: () => void;
}) {
  const chapter = gitaChapters.find((item) => item.number === chapterNumber) ?? gitaChapters[0];
  if (!chapter) return null;

  return (
    <FeatureStage feature="gita" image={kurukshetra} onHome={onHome} onFlute={onFlute}>
      <section className="learning-shell gita-shell" aria-label="Bhagavad Gita chapter journey">
        <FeatureIntro
          eyebrow="KRISHNA’S WISDOM · 18 CHAPTERS"
          title={<>Bhagavad <em>Gita.</em></>}
          note="An original, child-friendly retelling of each chapter’s central ideas."
        />
        <Button type="button" variant="outline" className="wisdom-story-link world-button" onClick={onWisdom}><Sparkles size={16} aria-hidden="true" /> Krishna’s story <ArrowRight size={16} aria-hidden="true" /></Button>
        <div className="gita-reader-layout">
          <nav className="chapter-index" aria-label="All 18 Gita chapters">
            <div className="chapter-index__heading"><BookOpen size={16} aria-hidden="true" /><span>Choose a chapter</span></div>
            <div className="chapter-index__list">
              {gitaChapters.map((item) => (
                <Button
                  key={item.number}
                  type="button"
                  variant="ghost"
                  className={`chapter-index__item ${item.number === chapter.number ? "chapter-index__item--active" : ""}`}
                  aria-current={item.number === chapter.number ? "step" : undefined}
                  onClick={() => onChapterChange(item.number)}
                >
                  <span className="chapter-index__number">{String(item.number).padStart(2, "0")}</span>
                  <span className="chapter-index__label">{item.title}</span>
                </Button>
              ))}
            </div>
          </nav>

          <article className="chapter-book" key={chapter.number} aria-labelledby="chapter-book-title">
            <div className="chapter-book__topline">
              <span>CHAPTER {String(chapter.number).padStart(2, "0")} <span>OF 18</span></span>
              <span className="chapter-book__theme"><Star size={13} fill="currentColor" aria-hidden="true" /> {chapter.theme}</span>
            </div>
            <div className="chapter-book__progress" role="progressbar" aria-label="Gita chapter journey" aria-valuemin={1} aria-valuemax={18} aria-valuenow={chapter.number}>
              <span style={{ width: `${(chapter.number / gitaChapters.length) * 100}%` }} />
            </div>
            <h2 id="chapter-book-title">{chapter.title}</h2>
            <p className="chapter-book__sanskrit">{chapter.sanskritTitle}</p>
            <div className="chapter-book__story">
              {chapter.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="chapter-book__wisdom">
              <span className="chapter-book__wisdom-icon"><Heart size={16} fill="currentColor" aria-hidden="true" /></span>
              <div><span>A THOUGHT TO CARRY</span><p>{chapter.takeaway}</p></div>
            </div>
            <p className="chapter-book__reflection"><Sparkles size={15} aria-hidden="true" /><span>{chapter.reflection}</span></p>
            <div className="chapter-book__navigation">
              <Button type="button" variant="outline" className="world-button" disabled={chapter.number === 1} onClick={() => onChapterChange(chapter.number - 1)}>
                <ArrowLeft size={17} aria-hidden="true" /> Previous
              </Button>
              <span>{chapter.number} / {gitaChapters.length}</span>
              <Button type="button" variant="default" className="world-button" disabled={chapter.number === gitaChapters.length} onClick={() => onChapterChange(chapter.number + 1)}>
                Next chapter <ArrowRight size={17} aria-hidden="true" />
              </Button>
            </div>
          </article>
        </div>
      </section>
    </FeatureStage>
  );
}

export function StoryLibraryWorld({ onHome, onFlute }: { onHome: () => void; onFlute: () => void }) {
  const [storyId, setStoryId] = useState(divasyaStories[0]?.id ?? "");
  const [partIndex, setPartIndex] = useState(0);
  const story = divasyaStories.find((item) => item.id === storyId) ?? divasyaStories[0];
  const part = story?.parts[partIndex];

  if (!story || !part) return null;

  const chooseStory = (nextStory: DivasyaStory) => {
    setStoryId(nextStory.id);
    setPartIndex(0);
  };

  return (
    <FeatureStage feature="stories" image={krishnaDialogue} onHome={onHome} onFlute={onFlute}>
      <section className="learning-shell story-shell" aria-label="Story time">
        <FeatureIntro eyebrow="STORY TIME · TAKE A QUIET MOMENT" title={<>Stories that <em>stay with us.</em></>} note="Find a comfortable spot and travel through a story, one scene at a time." />
        <div className="story-library-layout">
          <nav className="story-shelf" aria-label="Choose a story">
            <div className="story-shelf__heading"><Feather size={16} aria-hidden="true" /><span>Choose a tale</span></div>
            {divasyaStories.map((item, index) => (
              <Button key={item.id} type="button" variant="ghost" className={`story-shelf__item ${story.id === item.id ? "story-shelf__item--active" : ""}`} aria-pressed={story.id === item.id} onClick={() => chooseStory(item)}>
                <span className="story-shelf__number">0{index + 1}</span>
                <span><strong>{item.title}</strong><small>{item.lesson}</small></span>
              </Button>
            ))}
          </nav>
          <article className="story-reading" key={`${story.id}-${partIndex}`} aria-labelledby="story-reading-title">
            <div className="story-reading__topline"><span>{story.setting}</span><span>SCENE {partIndex + 1} OF {story.parts.length}</span></div>
            <h2 id="story-reading-title">{story.title}</h2>
            <p className="story-reading__lesson"><Heart size={14} fill="currentColor" aria-hidden="true" /> {story.lesson}</p>
            <div className="story-reading__progress" role="progressbar" aria-label="Story progress" aria-valuemin={1} aria-valuemax={story.parts.length} aria-valuenow={partIndex + 1}>
              <span style={{ width: `${((partIndex + 1) / story.parts.length) * 100}%` }} />
            </div>
            <h3>{part.title}</h3>
            <div className="story-reading__text">{part.text.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            <div className="story-reading__navigation">
              <Button type="button" variant="outline" className="world-button" disabled={partIndex === 0} onClick={() => setPartIndex((current) => Math.max(0, current - 1))}>
                <ArrowLeft size={17} aria-hidden="true" /> Previous scene
              </Button>
              <Button type="button" variant="default" className="world-button" onClick={() => setPartIndex((current) => current + 1 < story.parts.length ? current + 1 : 0)}>
                {partIndex + 1 === story.parts.length ? "Read again" : "Next scene"} <ArrowRight size={17} aria-hidden="true" />
              </Button>
            </div>
          </article>
        </div>
      </section>
    </FeatureStage>
  );
}

type GameId = "memory" | "trail" | "rangoli";
const gameTabs: Array<{ id: GameId; label: string; icon: string; note: string }> = [
  { id: "memory", label: "Memory Meadow", icon: "✿", note: "Find the matching pairs" },
  { id: "trail", label: "Moru’s Trail", icon: "🪶", note: "Follow the repeating patterns" },
  { id: "rangoli", label: "Rangoli Slide", icon: "✦", note: "Put the petals back in order" },
];

function MemoryMeadow() {
  const [cards, setCards] = useState<MemoryCard[]>(() => createMemoryDeck());
  const [openCards, setOpenCards] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [message, setMessage] = useState("Turn over two tiles and find their matching symbols.");
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
  }, []);

  const reset = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    setCards(createMemoryDeck());
    setOpenCards([]);
    setMatchedPairs([]);
    setMoves(0);
    setMessage("Turn over two tiles and find their matching symbols.");
  };

  const reveal = (card: MemoryCard) => {
    if (matchedPairs.includes(card.id) || openCards.includes(card.cardId) || openCards.length === 2) return;
    const nextOpen = [...openCards, card.cardId];
    setOpenCards(nextOpen);
    if (nextOpen.length !== 2) return;

    setMoves((current) => current + 1);
    const first = cards.find((item) => item.cardId === nextOpen[0]);
    if (isMemoryMatch(first, card)) {
      setMatchedPairs((current) => [...current, card.id]);
      setOpenCards([]);
      setMessage("A lovely match! Keep looking.");
      if (matchedPairs.length + 1 === memorySymbols.length) setMessage("Every pair found. Moru is celebrating!");
      return;
    }

    setMessage("Not a pair yet. Take another look.");
    timer.current = window.setTimeout(() => setOpenCards([]), 850);
  };

  return (
    <div className="game-board game-board--memory">
      <div className="game-board__heading"><div><p className="world-eyebrow">A LITTLE MEMORY GAME</p><h2>Memory Meadow</h2><p>Turn over two tiles and look for the matching symbols.</p></div><div className="game-board__score"><span>MOVES</span><strong>{moves}</strong></div></div>
      <div className="memory-grid" role="group" aria-label="Memory matching tiles">
        {cards.map((card) => {
          const revealed = openCards.includes(card.cardId) || matchedPairs.includes(card.id);
          return (
            <Button key={card.cardId} type="button" variant="ghost" className={`memory-tile ${revealed ? "memory-tile--revealed" : ""} ${matchedPairs.includes(card.id) ? "memory-tile--matched" : ""}`} aria-label={revealed ? `${card.label}${matchedPairs.includes(card.id) ? ", matched" : ""}` : "Reveal a memory tile"} aria-pressed={revealed} onClick={() => reveal(card)} disabled={revealed}>
              <span aria-hidden="true">{revealed ? card.symbol : "✦"}</span>
            </Button>
          );
        })}
      </div>
      <div className="game-board__footer"><p role="status" aria-live="polite">{message}</p><Button type="button" variant="outline" className="game-reset" onClick={reset}><RotateCcw size={15} aria-hidden="true" /> New game</Button></div>
    </div>
  );
}

function MoruTrail() {
  const [puzzleIndex, setPuzzleIndex] = useState(0);
  const [message, setMessage] = useState("Look closely at the trail. What should come next?");
  const [solved, setSolved] = useState(false);
  const puzzle = trailPuzzles[puzzleIndex];

  const answer = (label: string) => {
    if (solved) return;
    if (isTrailAnswerCorrect(puzzle, label)) {
      setSolved(true);
      setMessage(puzzle?.explanation ?? "You found the pattern!");
    } else {
      setMessage("Almost. Look at how the trail repeats and try once more.");
    }
  };

  const next = () => {
    if (puzzleIndex + 1 >= trailPuzzles.length) {
      setPuzzleIndex(0);
    } else {
      setPuzzleIndex((current) => current + 1);
    }
    setSolved(false);
    setMessage("Look closely at the trail. What should come next?");
  };

  if (!puzzle) return null;

  return (
    <div className="game-board game-board--trail" key={puzzleIndex}>
      <div className="game-board__heading"><div><p className="world-eyebrow">A PATTERN PUZZLE</p><h2>Moru’s Trail</h2><p>Follow the little signs to discover what comes next.</p></div><div className="game-board__score"><span>TRAIL</span><strong>{puzzleIndex + 1}<small> / {trailPuzzles.length}</small></strong></div></div>
      <div className="trail-sequence" aria-label={`Pattern: ${puzzle.sequence.join(" then ")}`}>
        {puzzle.sequence.map((symbol, index) => <span className="trail-sequence__tile" key={`${symbol}-${index}`}>{symbol}</span>)}
        <span className="trail-sequence__tile trail-sequence__tile--question" aria-label="What comes next?">?</span>
      </div>
      <p className="trail-question">{puzzle.question}</p>
      <div className="trail-choices" role="group" aria-label="Choose the next symbol">
        {puzzle.choices.map((choice) => <Button key={choice.label} type="button" variant="outline" className="trail-choice" disabled={solved} onClick={() => answer(choice.label)}><span aria-hidden="true">{choice.symbol}</span>{choice.label}</Button>)}
      </div>
      <div className="game-board__footer"><p role="status" aria-live="polite">{message}</p>{solved ? <Button type="button" variant="default" className="game-reset" onClick={next}>{puzzleIndex + 1 === trailPuzzles.length ? "Begin again" : "Next trail"}<ArrowRight size={15} aria-hidden="true" /></Button> : null}</div>
    </div>
  );
}

function RangoliSlide() {
  const [board, setBoard] = useState<SlidingTile[]>(() => shuffleRangoli());
  const [moves, setMoves] = useState(0);
  const complete = isRangoliSolved(board);

  const reset = () => {
    setBoard(shuffleRangoli());
    setMoves(0);
  };

  const move = (index: number) => {
    if (!canMoveRangoliTile(board, index)) return;
    setBoard((current) => moveRangoliTile(current, index));
    setMoves((current) => current + 1);
  };

  return (
    <div className="game-board game-board--rangoli">
      <div className="game-board__heading"><div><p className="world-eyebrow">A LITTLE SLIDING PUZZLE</p><h2>Rangoli Slide</h2><p>Move a tile beside the empty space to put the petals in order.</p></div><div className="game-board__score"><span>MOVES</span><strong>{moves}</strong></div></div>
      <div className="rangoli-game-grid" role="group" aria-label="Sliding rangoli puzzle">
        {board.map((tile, index) => tile === null ? (
          <div className="rangoli-game-tile rangoli-game-tile--empty" key={`empty-${index}`} aria-label="Empty space" />
        ) : (
          <Button key={tile} type="button" variant="outline" className={`rangoli-game-tile ${canMoveRangoliTile(board, index) ? "rangoli-game-tile--movable" : ""}`} aria-label={`Move tile ${tile} into the empty space`} disabled={!canMoveRangoliTile(board, index) || complete} onClick={() => move(index)}>
            <span className="rangoli-game-tile__petal" aria-hidden="true">✿</span><span>{tile}</span>
          </Button>
        ))}
      </div>
      <div className="game-board__footer"><p role="status" aria-live="polite">{complete ? "The rangoli is complete. Beautifully done!" : "Arrange the numbers from one to eight, leaving the last space empty."}</p><Button type="button" variant="outline" className="game-reset" onClick={reset}><RotateCcw size={15} aria-hidden="true" /> New puzzle</Button></div>
      <div className="rangoli-game-grid__goal" aria-label="Puzzle goal">{solvedRangoli.filter((tile): tile is number => tile !== null).map((tile) => <span key={tile}>{tile}</span>)}<span>✿</span></div>
    </div>
  );
}

export function GamesWorld({ onHome, onFlute }: { onHome: () => void; onFlute: () => void }) {
  const [selectedGame, setSelectedGame] = useState<GameId>("memory");

  return (
    <FeatureStage feature="games" image={vrindavan} onHome={onHome} onFlute={onFlute}>
      <section className="learning-shell games-shell" aria-label="Play with Moru">
        <FeatureIntro eyebrow="PLAY WITH MORU · THREE LITTLE CHALLENGES" title={<>Ready for a <em>little wonder?</em></>} note="Choose a game, take your time, and celebrate every try." />
        <nav className="game-picker" aria-label="Choose a game">
          {gameTabs.map((item) => <Button key={item.id} type="button" variant="ghost" className={`game-picker__item ${selectedGame === item.id ? "game-picker__item--active" : ""}`} aria-pressed={selectedGame === item.id} onClick={() => setSelectedGame(item.id)}><span className="game-picker__icon" aria-hidden="true">{item.icon}</span><span><strong>{item.label}</strong><small>{item.note}</small></span><ArrowRight className="game-picker__arrow" size={15} aria-hidden="true" /></Button>)}
        </nav>
        <div className="game-play-area" key={selectedGame}>
          {selectedGame === "memory" ? <MemoryMeadow /> : null}
          {selectedGame === "trail" ? <MoruTrail /> : null}
          {selectedGame === "rangoli" ? <RangoliSlide /> : null}
        </div>
      </section>
    </FeatureStage>
  );
}