const MORNING_GREETINGS = [
  "Good morning",
  "Top of the morning",
  "Rise and shine"
];

const AFTERNOON_GREETINGS = [
  "Good afternoon",
  "Hello there",
  "Hope your day is going well"
];

const EVENING_GREETINGS = [
  "Good evening",
  "Hope your evening is relaxing",
  "Evening greetings"
];

const NIGHT_GREETINGS = [
  "Hello night owl",
  "Burning the midnight oil",
  "Nighttime greetings"
];

const DEFAULT_GREETINGS = [
  "Hello",
  "Hi",
  "Hey"
];

function pickRandom(values: string[]): string {
  return values[Math.floor(Math.random() * values.length)];
}

function getGreetingBucket(hours: number): readonly string[] {
  if (hours >= 5 && hours < 12) return MORNING_GREETINGS;
  if (hours >= 12 && hours < 17) return AFTERNOON_GREETINGS;
  if (hours >= 17 && hours < 22) return EVENING_GREETINGS;
  if (hours >= 22 || hours < 5) return NIGHT_GREETINGS;
  return DEFAULT_GREETINGS;
}

export function getHelloGreeting(name: string, date: Date = new Date()): string {
  const hours = date.getHours();
  const greetings = getGreetingBucket(hours) ?? DEFAULT_GREETINGS;
  const greeting = pickRandom(greetings);
  return `${greeting}, ${name}!`;
}
