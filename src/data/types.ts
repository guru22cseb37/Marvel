export type CanonType =
  | "MCU Canon"
  | "Comic Canon"
  | "Fox X-Men"
  | "Sony / Raimi / Webb"
  | "Animated / Spider-Verse"
  | "Official Announcement"
  | "Reported / Rumor";

export type EraType =
  | "ERA 1: Before the Avengers"
  | "ERA 2: The Infinity Saga"
  | "ERA 3: The Multiverse Saga"
  | "Upcoming Productions";

export interface TimelineEntry {
  id: string;
  slug: string;
  title: string;
  type: "Movie" | "Series" | "Historical Event" | "Special Presentation" | "Upcoming";
  era: EraType;
  phase?: string;
  releaseDate: string;
  chronologicalOrder: number;
  inUniverseDate: string;
  summary: string;
  importantCharacters: string[];
  villains: string[];
  majorDeaths: string[];
  postCreditScenes: string[];
  connections: string[];
  artifacts: string[];
  timelineConsequences: string;
  whyItMattersToDoomsday: string;
  canonStatus: CanonType;
  // Detailed movie-by-movie story fields
  beforeThisMovie?: string;
  openingSituation?: string;
  chronologicalStory?: string[];
  keyRevelations?: string[];
  majorBattles?: string[];
  emotionalTurningPoints?: string[];
  endingExplained?: string;
  hiddenReferences?: string[];
  rememberBeforeDoomsday?: string[];
}

export type CharacterCategory =
  | "A. Original Avengers"
  | "B. Avengers & Allies"
  | "C. New Generation"
  | "D. Fantastic Four"
  | "E. X-Men & Mutants"
  | "F. Spider-Man Universes"
  | "G. Cosmic Characters"
  | "H. Asgard & Nine Realms"
  | "I. Marvel Villains"
  | "J. Supporting Characters";

export interface CharacterProfile {
  id: string;
  slug: string;
  name: string;
  aliases: string[];
  category: CharacterCategory;
  species: string;
  universe: string;
  canonType: CanonType;
  firstAppearance: string;
  originStory: string;
  childhoodAndFamily: string;
  powersAndAbilities: string[];
  weaknesses: string[];
  weaponsAndEquipment: string[];
  relationships: string[];
  allies: string[];
  enemies: string[];
  importantBattles: string[];
  characterDevelopment: string;
  majorSacrifices: string;
  deathsAndResurrections: string;
  currentStatus: string;
  connectionsToDoomsday: string;
  comicDifferences: string;
  accentColor?: "crimson" | "doom" | "silver" | "gold" | "blue";
}

export interface UniverseEntry {
  id: string;
  designation: string;
  name: string;
  continuityGroup: string;
  origin: string;
  majorCharacters: string[];
  majorEvents: string[];
  majorVillains: string[];
  timelineSummary: string;
  differencesFromMCU: string;
  crossovers: string[];
  currentStatus: string;
}

export type ReliabilityTier = "GREEN" | "BLUE" | "YELLOW" | "ORANGE" | "RED";

export interface RumorEntry {
  id: string;
  tier: ReliabilityTier;
  tierLabel: string;
  topic: string;
  claim: string;
  source: string;
  publicationDate: string;
  reliabilityAssessment: string;
  marvelConfirmed: boolean;
  whatRemainsUnknown: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: "MCU" | "Multiverse" | "Doctor Doom" | "X-Men" | "Fantastic Four" | "Secret Wars";
}

export interface ConnectionNode {
  id: string;
  label: string;
  group: "Avengers" | "Fantastic Four" | "X-Men" | "Multiverse" | "Villains" | "Cosmic";
  description: string;
  universe: string;
}

export interface ConnectionEdge {
  source: string;
  target: string;
  relationship: string;
}
