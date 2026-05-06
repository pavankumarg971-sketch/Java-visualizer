import { parseJavaCode } from "./javaParser";
import { simulateMemory } from "./memorySimulator";

export function executeJava(code: string) {
  const parsed = parseJavaCode(code);
  return simulateMemory(parsed);
}