import ancientBrihadisvara from "@/assets/brihadisvara.jpg";
import ancientHampi from "@/assets/hampi.jpg";
import ancientKhajuraho from "@/assets/khajuraho.jpg";
import ancientKonark from "@/assets/konark.jpg";
import ancientMahabalipuram from "@/assets/mahabalipuram.jpg";
import ancientPattadakal from "@/assets/pattadakal.jpg";
import ancientJagannath from "@/assets/jagannath-temple.jpg";
import ancientKedarnath from "@/assets/kedarnath-temple.jpg";
import ancientMeenakshi from "@/assets/meenakshi-temple.jpg";
import ancientSomnath from "@/assets/somnath-temple.jpg";

export type GitaChapter = {
  number: number;
  sanskritTitle: string;
  title: string;
  theme: string;
  story: [string, string];
  takeaway: string;
  reflection: string;
};

export const gitaChapters: GitaChapter[] = [
  {
    number: 1,
    sanskritTitle: "Arjuna Vishada Yoga",
    title: "Arjuna’s Question",
    theme: "It is brave to ask for help",
    story: [
      "On the field of Kurukshetra, Arjuna looks across the two armies and sees people he loves on both sides. His bow feels heavy. Instead of pretending to be sure, he tells Krishna honestly that his heart is troubled.",
      "Krishna does not hurry him or laugh at his worry. He listens. The Gita begins with a thoughtful question: when a choice feels very hard, how can we find a wise and caring way forward?",
    ],
    takeaway: "A difficult feeling can be the beginning of a thoughtful conversation.",
    reflection: "Who could you talk to when a choice feels too big?",
  },
  {
    number: 2,
    sanskritTitle: "Sankhya Yoga",
    title: "The Steady Heart",
    theme: "Pause, learn, and keep your balance",
    story: [
      "Krishna reminds Arjuna that life changes, while the deepest part of who we are is more than a passing worry. He invites Arjuna to take a breath and look beyond the first rush of sadness or fear.",
      "A steady heart does not mean never feeling upset. It means making room for feelings, listening to wise guidance, and choosing a next step with care—even when the whole path is not yet clear.",
    ],
    takeaway: "A calm pause can help us see more than one possibility.",
    reflection: "What helps you feel a little steadier when things change?",
  },
  {
    number: 3,
    sanskritTitle: "Karma Yoga",
    title: "The Joy of Doing Your Part",
    theme: "Give your best to the work in front of you",
    story: [
      "Arjuna wonders whether it is better to step away from every difficult task. Krishna explains that each person has a part to play, and that thoughtful action can help a whole community.",
      "The lesson is not to chase applause or worry about controlling every result. Instead, choose what is kind and responsible, then give that work your honest effort—like a gardener caring for a seed without pulling it to make it grow.",
    ],
    takeaway: "Do the helpful thing in front of you with care.",
    reflection: "What small job could you do today to help someone?",
  },
  {
    number: 4,
    sanskritTitle: "Jnana Karma Sanyasa Yoga",
    title: "Wisdom in Action",
    theme: "Let learning guide what you do",
    story: [
      "Krishna tells Arjuna that wisdom is shared from one generation to the next, like a lamp lighting another lamp. When people forget what is fair and caring, wise teachers help them remember.",
      "Learning matters most when it changes how we act. Arjuna can bring what he has learned into the choice before him: think clearly, act honestly, and remember that helpful work can be offered for the good of all.",
    ],
    takeaway: "What we learn can become a light for our choices.",
    reflection: "What is one kind thing you learned from someone else?",
  },
  {
    number: 5,
    sanskritTitle: "Karma Sanyasa Yoga",
    title: "A Quiet Kind of Freedom",
    theme: "Care for others without keeping score",
    story: [
      "Arjuna asks whether wisdom comes from stepping away or from continuing to help. Krishna explains that an unselfish heart can bring peace in either path; what matters is letting go of pride and the need to be praised.",
      "Imagine helping a friend because they need help, not because you expect a prize. The action still matters, but the heart feels lighter when kindness is not a bargain.",
    ],
    takeaway: "Kindness feels free when it is not a trade.",
    reflection: "Have you ever helped someone just because it was the right thing?",
  },
  {
    number: 6,
    sanskritTitle: "Dhyana Yoga",
    title: "The Practice of a Calm Mind",
    theme: "Gently bring your attention back",
    story: [
      "Krishna describes a quiet practice: find a steady place, sit comfortably, and let the mind rest on one thing. Arjuna says the mind can wander like the wind.",
      "Krishna agrees that practice takes patience. Each time Arjuna notices his thoughts have wandered, he can kindly bring them back—without scolding himself. A small return is still a real practice.",
    ],
    takeaway: "Patience grows when we begin again gently.",
    reflection: "Can you notice one sound around you, then return to your breath?",
  },
  {
    number: 7,
    sanskritTitle: "Jnana Vijnana Yoga",
    title: "Wonder All Around Us",
    theme: "Look closely at the world we share",
    story: [
      "Krishna invites Arjuna to notice the many ways life is held together: water that refreshes, sunlight that warms, and the strength that helps people keep going.",
      "The world is not something to rush past. Looking closely at a leaf, a river, or a caring friend can awaken wonder and gratitude for the life all around us.",
    ],
    takeaway: "Wonder can begin with noticing what is already here.",
    reflection: "What part of nature makes you pause and look?",
  },
  {
    number: 8,
    sanskritTitle: "Akshara Brahma Yoga",
    title: "Remember What Matters",
    theme: "Let your deepest values guide you",
    story: [
      "Arjuna asks Krishna about what lasts beyond change. Krishna answers by pointing to the importance of what we remember and love, especially when a moment is uncertain.",
      "The chapter asks us to practice remembering what matters before a hard moment arrives. A child who practices honesty, care, and courage can carry those values into a new place or challenge.",
    ],
    takeaway: "The values we practice can travel with us.",
    reflection: "Which value would you like to carry into tomorrow?",
  },
  {
    number: 9,
    sanskritTitle: "Raja Vidya Raja Guhya Yoga",
    title: "The Wisdom of an Open Heart",
    theme: "Sincerity matters more than a grand gift",
    story: [
      "Krishna shares a teaching that is both deep and simple: a small offering made with love is precious. Arjuna hears that a caring heart can make even an ordinary gift meaningful.",
      "A cup of water, a flower, or a helpful word can become a beautiful offering when it is given sincerely. The chapter makes wisdom feel close enough for everyday life.",
    ],
    takeaway: "A little care can make a simple gift shine.",
    reflection: "What small gift of time or help could you offer someone?",
  },
  {
    number: 10,
    sanskritTitle: "Vibhuti Yoga",
    title: "The Many Faces of Wonder",
    theme: "Notice greatness in the world around you",
    story: [
      "Arjuna asks how to recognize the divine in daily life. Krishna points toward the most wonderful things in nature and in people: the brightness of the sun, the courage of a hero, the wisdom of a teacher.",
      "The examples are invitations to look with fresh eyes. Whenever we meet beauty, strength, or wisdom, we can pause and remember that the world holds more wonder than one person can name.",
    ],
    takeaway: "Greatness can remind us to be grateful, not boastful.",
    reflection: "What is something wonderful you noticed this week?",
  },
  {
    number: 11,
    sanskritTitle: "Vishvarupa Darshana Yoga",
    title: "A Vast and Brilliant Vision",
    theme: "We belong to a world larger than ourselves",
    story: [
      "Krishna offers Arjuna a vision beyond ordinary sight: a universe filled with countless forms, colors, and moments all connected. Arjuna sees that life is far bigger than the single scene in front of him.",
      "The vision fills him with awe. It helps him understand that he is part of a vast world, and that every choice lives within a web of other lives and times.",
    ],
    takeaway: "Awe can help us feel connected to something larger.",
    reflection: "When have you felt amazed by how big the world is?",
  },
  {
    number: 12,
    sanskritTitle: "Bhakti Yoga",
    title: "The Path of Love",
    theme: "Practice kindness with a steady heart",
    story: [
      "Arjuna asks about the people who walk toward Krishna with love and trust. Krishna describes a heart that is gentle, patient, friendly, and not eager to hurt anyone.",
      "This path does not ask for a perfect person. It invites practice: speak kindly, share what you can, and keep caring even when the day is difficult.",
    ],
    takeaway: "Love becomes visible through the way we treat others.",
    reflection: "What could a kind word change for someone today?",
  },
  {
    number: 13,
    sanskritTitle: "Kshetra Kshetrajna Vibhaga Yoga",
    title: "The Field and the Knower",
    theme: "Notice the difference between a feeling and you",
    story: [
      "Krishna compares the body to a field where many experiences grow: thoughts, feelings, and sensations. The one who notices those experiences is like a careful gardener learning what is happening in the field.",
      "A feeling may be strong, but it does not have to decide every action. By noticing a feeling with curiosity, Arjuna can choose a response rather than being swept away.",
    ],
    takeaway: "We can notice a feeling without becoming the feeling.",
    reflection: "What feeling can you name right now, without judging it?",
  },
  {
    number: 14,
    sanskritTitle: "Gunatraya Vibhaga Yoga",
    title: "Three Colors of the Mind",
    theme: "Learn what helps your mind feel clear",
    story: [
      "Krishna describes three qualities that move through nature and through our moods: clarity and calm, restless energy, and heaviness or confusion. They are like changing colors in the sky, not labels for good or bad people.",
      "By noticing which quality is strongest, Arjuna can choose what may help—rest when he is tired, a pause when he is restless, or a little light and learning when he feels confused.",
    ],
    takeaway: "Moods change, and helpful choices can change with them.",
    reflection: "What helps you when your thoughts feel cloudy or busy?",
  },
  {
    number: 15,
    sanskritTitle: "Purushottama Yoga",
    title: "The Tree of Life",
    theme: "Stay rooted in what is true and caring",
    story: [
      "Krishna describes a great tree with roots above and branches spreading through the world. Its leaves are like knowledge, and its branches reach into many different experiences.",
      "To understand the tree, Arjuna must look beyond the tangled branches to the roots that give life. The image asks us to stay connected to what is lasting and good while life keeps growing in new directions.",
    ],
    takeaway: "Strong roots help us grow through change.",
    reflection: "What good value helps you feel rooted?",
  },
  {
    number: 16,
    sanskritTitle: "Daivasura Sampad Vibhaga Yoga",
    title: "Qualities That Help Us Flourish",
    theme: "Choose courage, honesty, and care",
    story: [
      "Krishna names qualities that help people and communities flourish: fearlessness, truthfulness, patience, compassion, and self-control. He also warns that anger, greed, and pride can make a person's world smaller.",
      "These qualities are choices to practice, not permanent names for people. When Arjuna notices an unhelpful impulse, he can pause and choose a more generous response.",
    ],
    takeaway: "Our next choice can make more room for kindness.",
    reflection: "Which helpful quality would you like to practice this week?",
  },
  {
    number: 17,
    sanskritTitle: "Shraddhatraya Vibhaga Yoga",
    title: "The Care Behind Our Choices",
    theme: "Let thoughtful intention shape what you do",
    story: [
      "Arjuna wonders why people can believe in different things. Krishna explains that our habits and intentions shape the way we pray, eat, give, and practice discipline.",
      "The chapter invites Arjuna to look at the care behind an action. Is it chosen thoughtfully, done with balance, and offered without showing off? Small everyday choices can carry a clear and kind intention.",
    ],
    takeaway: "A caring intention changes the way an action feels.",
    reflection: "What is one ordinary action you can do more thoughtfully?",
  },
  {
    number: 18,
    sanskritTitle: "Moksha Sannyasa Yoga",
    title: "A Clear Choice, A Brave Step",
    theme: "Bring what you have learned into the world",
    story: [
      "Krishna gathers the teachings together: understand your part, act with care, practice patience, and offer your effort without trying to control every outcome. Then he gives Arjuna room to think and choose for himself.",
      "Arjuna's confusion begins to clear. He is ready to act with a steadier heart—not because every question has vanished, but because he has listened, learned, and chosen a path that feels responsible.",
    ],
    takeaway: "Wisdom helps us choose; courage helps us begin.",
    reflection: "What lesson from your journey will you carry with you?",
  },
];

export type StoryPart = { title: string; text: string };
export type DivasyaStory = {
  id: string;
  title: string;
  setting: string;
  lesson: string;
  parts: StoryPart[];
};

export const divasyaStories: DivasyaStory[] = [
  {
    id: "govardhan",
    title: "The Hill That Held the Rain",
    setting: "A story from Vrindavan",
    lesson: "Care for the home we share",
    parts: [
      { title: "A day of thanks", text: "In Vrindavan, the people prepared a festival to thank the clouds for bringing rain. Young Krishna watched the busy village and asked everyone to notice another gift close at hand: Govardhan Hill, its grasses, clear streams, trees, and the animals it sheltered.\n\nThe villagers looked again. The hill gave them food and shade; the streams gave water; the forest was home to birds and creatures. They decided to celebrate the whole living landscape with songs, food, and gratitude." },
      { title: "Clouds gather", text: "Before long, dark clouds filled the sky and rain began to fall. The wind grew loud, and the villagers hurried to find a safe place together. Krishna saw their worry and invited everyone to come close.\n\nIn the old story, Krishna lifted Govardhan Hill like a great sheltering umbrella. Families, neighbors, cows, and calves gathered beneath it, looking after one another while the rain swept past." },
      { title: "A shelter for all", text: "The storm went on, but the people stood together beneath the hill. They shared food, comforted the little ones, and made room for every creature. No one was asked whether they were important enough to be safe.\n\nAt last the clouds began to drift away. The villagers stepped back into the sunlight, grateful for Krishna's courage and for the shelter their home had given them." },
      { title: "A promise to care", text: "When the sky cleared, the people returned to the hill with a new kind of celebration. They promised to care for the streams, trees, fields, and animals that made their home possible.\n\nThe story is a reminder that nature is not only a place we visit. It is a home we share—and small acts of care can help that home flourish." },
    ],
  },
  {
    id: "sudama",
    title: "Sudama’s Little Bundle",
    setting: "A friendship story",
    lesson: "True friendship welcomes us as we are",
    parts: [
      { title: "An old friend", text: "Sudama remembered the days when he and Krishna had studied together. Years had passed. Krishna had become a king, while Sudama lived simply with his family. One day, his wife gently suggested that he visit his dear friend.\n\nSudama felt shy about arriving at a palace with nothing grand to offer. At last he packed a small bundle of puffed rice, the humble treat his family could share, and began the journey." },
      { title: "A warm welcome", text: "When Krishna heard that Sudama had arrived, he hurried to greet him. He welcomed his old friend with joy, helped him sit comfortably, and asked about the days they had shared.\n\nSudama's nervousness slowly faded. Krishna did not measure their friendship by clothing, wealth, or status. They laughed about their childhood and spoke as if no time had passed." },
      { title: "A gift from the heart", text: "Sudama tried to hide the small bundle, but Krishna noticed it and asked what he had brought. Sudama offered the puffed rice with a bashful smile. Krishna received it as a precious gift because it had been given with affection.\n\nThey shared their meal and their memories. Sudama had come worried about asking for help, but his friend had already shown him what mattered most: he was welcome." },
      { title: "The journey home", text: "When Sudama finally returned home, he carried the warmth of the visit with him. The traditional story describes a surprising change in his home, but Sudama's greatest discovery was that a true friend had never forgotten him.\n\nFriendship does not grow from comparing what people own. It grows through remembering, listening, welcoming, and sharing what we can." },
    ],
  },
  {
    id: "arjuna-eye",
    title: "Arjuna and the Bird’s Eye",
    setting: "A tale of careful attention",
    lesson: "Give your attention to the next helpful step",
    parts: [
      { title: "A quiet test", text: "One morning, teacher Drona placed a wooden bird high in a tree and invited his students to practice their aim. Before each student began, he asked a question: what can you see?\n\nThe students named the tree, the branches, the sky, and the bird. Arjuna waited for his turn, listening carefully to the question." },
      { title: "What Arjuna noticed", text: "When Drona asked Arjuna what he could see, Arjuna answered that he could see the bird's eye. The teacher asked about the tree and the branches. Arjuna said he could not see them just then; his attention was on the small target.\n\nDrona smiled and invited him to begin. Arjuna's careful focus helped him do the task he had been asked to practice." },
      { title: "Focus with kindness", text: "The story is not saying that we should ignore everyone around us. Arjuna had already listened to his teacher and understood the task. For that moment, he let his attention rest on one clear goal.\n\nWhen a job feels too large, it can help to find the next small step and give it our care." },
      { title: "One step at a time", text: "Arjuna thanked Drona for the lesson. Later, he remembered that attention works best when it is paired with patience and practice.\n\nYou can try it too: choose one little task, take a breath, and give it your full attention for a short while. When your mind wanders, simply begin again." },
    ],
  },
  {
    id: "kaliya",
    title: "Krishna and the River’s Song",
    setting: "A story by the Yamuna",
    lesson: "Courage can protect life and invite change",
    parts: [
      { title: "A troubled river", text: "One day, the people of Vrindavan noticed that a part of the Yamuna had become unsafe. In the traditional story, the serpent Kaliya had made his home in the river, and the water around him was no longer welcoming to the village animals.\n\nKrishna saw the villagers' worry. He understood that protecting the river meant helping everyone who depended on it." },
      { title: "A brave leap", text: "Krishna leapt into the water and met Kaliya. The river churned as the two struggled. Krishna stayed brave and steady, while the people waited together on the bank, hoping their friend would return safely.\n\nIn the story's turning moment, Krishna danced lightly upon Kaliya's many hoods. The serpent could no longer keep the river in fear." },
      { title: "A choice to change", text: "Kaliya's family pleaded for mercy. Krishna asked the serpent to leave the Yamuna and find a different home. The river could be shared again, and the creatures who needed its water could return.\n\nThe story holds both courage and compassion: Krishna protects the river, then gives Kaliya a chance to change his actions." },
      { title: "The river runs clear", text: "The villagers welcomed Krishna back. In the days that followed, the river's banks felt lively again, and the community remembered to care for the water that sustained them.\n\nWhen we see harm, courage can mean acting to protect others. Compassion can mean helping someone make a better choice—while still keeping everyone safe." },
    ],
  },
];

export type TempleWorld = {
  id: string;
  name: string;
  region: string;
  image: string;
  landmark: string;
  note: string;
  detail: string;
};

export const templeWorlds: TempleWorld[] = [
  { id: "hampi", name: "Hampi", region: "Karnataka", image: ancientHampi, landmark: "Vijaya Vittala Temple", note: "Stone chariots, quiet rivers, and boulder hills in a golden glow.", detail: "The carved stone chariot is among the best-known sights of the Vijaya Vittala temple complex." },
  { id: "konark", name: "Konark", region: "Odisha", image: ancientKonark, landmark: "Sun Temple", note: "Follow the light to the temple built like the Sun’s great chariot.", detail: "The Sun Temple is renowned for its remarkable stone wheels and chariot-shaped design." },
  { id: "brihadisvara", name: "Brihadisvara", region: "Tamil Nadu", image: ancientBrihadisvara, landmark: "Brihadisvara Temple", note: "A monumental temple rises into a quiet, rose-gold morning.", detail: "Its soaring vimana has watched over Thanjavur for many centuries." },
  { id: "mahabalipuram", name: "Mahabalipuram", region: "Tamil Nadu", image: ancientMahabalipuram, landmark: "Shore Temple", note: "Stone stories meet the sea along a bright blue coastline.", detail: "The Shore Temple stands beside the Bay of Bengal, shaped by sea air and time." },
  { id: "khajuraho", name: "Khajuraho", region: "Madhya Pradesh", image: ancientKhajuraho, landmark: "Western Group of Temples", note: "Wander among carved stone towers and gardens touched by dawn.", detail: "The temples are known for their detailed stone carvings and carefully shaped towers." },
  { id: "pattadakal", name: "Pattadakal", region: "Karnataka", image: ancientPattadakal, landmark: "Pattadakal Temple Complex", note: "A peaceful temple town where many architectural ideas meet.", detail: "The group of temples shows how builders shared and blended architectural ideas." },
  { id: "kedarnath", name: "Kedarnath", region: "Uttarakhand", image: ancientKedarnath, landmark: "Kedarnath Temple", note: "A stone shrine rests among snowy Himalayan peaks and bright mountain streams.", detail: "Kedarnath sits high in the Himalayas, surrounded by dramatic mountain scenery." },
  { id: "meenakshi", name: "Madurai", region: "Tamil Nadu", image: ancientMeenakshi, landmark: "Meenakshi Amman Temple", note: "Colorful towers and a quiet lotus pond invite a closer look.", detail: "The temple’s tall gopurams are celebrated for their many sculpted details." },
  { id: "jagannath", name: "Puri", region: "Odisha", image: ancientJagannath, landmark: "Jagannath Temple", note: "A grand temple rises above a coastal town beneath fluttering flags.", detail: "Puri’s Jagannath Temple is a major landmark near the Bay of Bengal." },
  { id: "somnath", name: "Somnath", region: "Gujarat", image: ancientSomnath, landmark: "Somnath Temple", note: "Sea waves meet a carved stone temple along India’s western coast.", detail: "Somnath stands on the Saurashtra coast, with the Arabian Sea beside it." },
];

export type MemorySymbol = { id: string; label: string; symbol: string };
export type MemoryCard = MemorySymbol & { cardId: string };

export const memorySymbols: MemorySymbol[] = [
  { id: "lotus", label: "Lotus", symbol: "✿" },
  { id: "feather", label: "Peacock feather", symbol: "🪶" },
  { id: "flute", label: "Flute", symbol: "♫" },
  { id: "peacock", label: "Peacock", symbol: "🦚" },
  { id: "sun", label: "Sun", symbol: "☀" },
  { id: "star", label: "Star", symbol: "✦" },
];

export function createMemoryDeck(random: () => number = Math.random): MemoryCard[] {
  const deck = memorySymbols.flatMap((item) => [
    { ...item, cardId: `${item.id}-one` },
    { ...item, cardId: `${item.id}-two` },
  ]);

  for (let index = deck.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.min(index, Math.floor(random() * (index + 1)));
    const current = deck[index];
    const swap = deck[swapIndex];
    if (current && swap) {
      deck[index] = swap;
      deck[swapIndex] = current;
    }
  }

  return deck;
}

export function isMemoryMatch(first: MemoryCard | undefined, second: MemoryCard | undefined): boolean {
  return first !== undefined && second !== undefined && first.id === second.id && first.cardId !== second.cardId;
}

export type SlidingTile = number | null;
export const solvedRangoli: SlidingTile[] = [1, 2, 3, 4, 5, 6, 7, 8, null];

export function canMoveRangoliTile(board: SlidingTile[], tileIndex: number): boolean {
  if (!Number.isInteger(tileIndex) || tileIndex < 0 || tileIndex >= board.length) return false;
  const emptyIndex = board.indexOf(null);
  if (emptyIndex < 0 || board[tileIndex] === null) return false;

  const row = Math.floor(tileIndex / 3);
  const column = tileIndex % 3;
  const emptyRow = Math.floor(emptyIndex / 3);
  const emptyColumn = emptyIndex % 3;
  return Math.abs(row - emptyRow) + Math.abs(column - emptyColumn) === 1;
}

export function moveRangoliTile(board: SlidingTile[], tileIndex: number): SlidingTile[] {
  if (!canMoveRangoliTile(board, tileIndex)) return board;
  const emptyIndex = board.indexOf(null);
  if (emptyIndex < 0) return board;

  const nextBoard = [...board];
  const tile = nextBoard[tileIndex];
  if (tile === undefined || tile === null) return board;
  nextBoard[emptyIndex] = tile;
  nextBoard[tileIndex] = null;
  return nextBoard;
}

export function isRangoliSolved(board: SlidingTile[]): boolean {
  return board.length === solvedRangoli.length && board.every((tile, index) => tile === solvedRangoli[index]);
}

export function shuffleRangoli(random: () => number = Math.random, moveCount = 28): SlidingTile[] {
  let board = [...solvedRangoli];
  for (let step = 0; step < moveCount; step += 1) {
    const choices = board.flatMap((tile, index) => tile !== null && canMoveRangoliTile(board, index) ? [index] : []);
    if (choices.length === 0) break;
    const choiceIndex = Math.min(choices.length - 1, Math.floor(random() * choices.length));
    const nextIndex = choices[choiceIndex];
    if (nextIndex !== undefined) board = moveRangoliTile(board, nextIndex);
  }
  return board;
}

export type TrailPuzzle = {
  sequence: string[];
  question: string;
  choices: Array<{ label: string; symbol: string }>;
  answer: string;
  explanation: string;
};

export const trailPuzzles: TrailPuzzle[] = [
  { sequence: ["✿", "🪶", "✿", "🪶", "✿"], question: "What comes next?", choices: [{ label: "Feather", symbol: "🪶" }, { label: "Lotus", symbol: "✿" }], answer: "Feather", explanation: "The lotus and feather take turns." },
  { sequence: ["☀", "☀", "♫", "☀", "☀"], question: "Which sign completes the rhythm?", choices: [{ label: "Flute", symbol: "♫" }, { label: "Star", symbol: "✦" }], answer: "Flute", explanation: "Two suns are followed by one flute." },
  { sequence: ["✦", "✿", "✿", "✦", "✿", "✿"], question: "Which shape appears next?", choices: [{ label: "Star", symbol: "✦" }, { label: "Peacock", symbol: "🦚" }], answer: "Star", explanation: "One star is followed by two lotuses." },
  { sequence: ["🪶", "♫", "🪶", "♫", "🪶"], question: "What belongs at the end?", choices: [{ label: "Flute", symbol: "♫" }, { label: "Feather", symbol: "🪶" }], answer: "Flute", explanation: "The feather and flute alternate." },
];

export function isTrailAnswerCorrect(puzzle: TrailPuzzle | undefined, answer: string): boolean {
  return puzzle !== undefined && puzzle.answer === answer;
}