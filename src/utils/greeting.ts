export function getDynamicGreeting(name: string): string {
  const hour = new Date().getHours();

  const morningGreetings = [
    `Good morning, ${name}! Rise and shine!`,
    `Hey ${name}, top of the morning to you!`,
    `Morning, ${name}! Hope you slept well!`,
    `Wakey wakey, ${name}!`,
  ];

  const afternoonGreetings = [
    `Good afternoon, ${name}!`,
    `Hey ${name}, hope your day is going well!`,
    `Afternoon, ${name}! How's it going?`,
    `Hi ${name}, happy afternoon!`,
  ];

  const eveningGreetings = [
    `Good evening, ${name}!`,
    `Evening, ${name}! How was your day?`,
    `Hey ${name}, hope you had a great day!`,
    `Hi ${name}, welcome to the evening!`,
  ];

  const nightGreetings = [
    `Hello ${name}! Burning the midnight oil?`,
    `Hey ${name}, working late?`,
    `Hi ${name}, night owl mode activated!`,
    `Greetings ${name}! The night is young!`,
  ];

  let greetings: string[];

  if (hour >= 5 && hour < 12) {
    greetings = morningGreetings;
  } else if (hour >= 12 && hour < 17) {
    greetings = afternoonGreetings;
  } else if (hour >= 17 && hour < 21) {
    greetings = eveningGreetings;
  } else {
    greetings = nightGreetings;
  }

  const randomIndex = Math.floor(Math.random() * greetings.length);
  return greetings[randomIndex];
}
