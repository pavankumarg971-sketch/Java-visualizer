export function parseJavaCode(code: string) {
  const events: any[] = [];
  const lines = code.split("\n");

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    const lineNumber = index + 1;

    if (
      trimmed === "" ||
      trimmed.includes("class") ||
      trimmed.includes("main") ||
      trimmed === "{" ||
      trimmed === "}"
    ) return;

    // OUTPUT
    if (trimmed.includes("System.out.println")) {
      const value = trimmed.split("(")[1].split(")")[0];

      events.push({
        type: "output",
        value,
        line: lineNumber
      });
      return;
    }

    // STRING
    if (trimmed.startsWith("String ")) {
      const parts = trimmed.replace(";", "").split("=");

      events.push({
        type: "string",
        variable: parts[0].replace("String", "").trim(),
        value: parts[1]?.trim(),
        line: lineNumber
      });
      return;
    }

    // OBJECT
    if (trimmed.includes("new ")) {
      const variable = trimmed.split("=")[0].trim();
      const className = trimmed.split("new ")[1].split("(")[0];

      events.push({
        type: "object",
        variable,
        className,
        line: lineNumber
      });
      return;
    }

    // PRIMITIVE
    if (trimmed.includes("=")) {
      const parts = trimmed.replace(";", "").split("=");
      const left = parts[0].trim().split(" ");

      events.push({
        type: "primitive",
        variable: left[left.length - 1],
        value: parts[1]?.trim(),
        line: lineNumber
      });
    }
  });

  return events;
}