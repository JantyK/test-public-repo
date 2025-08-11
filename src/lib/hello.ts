/**
 * A simple hello world function
 * @param name - Optional name to greet, defaults to "World"
 * @returns A greeting message
 */
export function helloWorld(name: string = "World"): string {
  return `Hello, ${name}!`;
}

/**
 * A hello world function that returns a React-friendly greeting object
 * @param name - Optional name to greet, defaults to "World"
 * @returns An object with greeting message and timestamp
 */
export function helloWorldData(name: string = "World") {
  return {
    message: `Hello, ${name}!`,
    timestamp: new Date().toISOString(),
  };
}