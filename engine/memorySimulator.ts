export function simulateMemory(events: any[]) {

  const timeline: any[] = [];

  const stack: string[] = [];
  const heap: string[] = [];
  const output: string[] = [];

  const variables: Record<string, any> = {};

  let addressCounter = 1;

  // STEP 1
  timeline.push({
    codeSegment: [
      "ClassLoader"
    ],

    staticSegment: [],

    stack: [],

    heap: [],

    output: [],

    log:
      "CODE SEGMENT → JVM loads class bytecode"
  });

  // STEP 2
  timeline.push({
    codeSegment: [
      "Bytecode Loaded"
    ],

    staticSegment: [
      "Class Metadata",
      "main() method"
    ],

    stack: [],

    heap: [],

    output: [],

    log:
      "STATIC SEGMENT → Class metadata and main() stored"
  });

  // STEP 3
  stack.push(
    "main() frame"
  );

  timeline.push({
    codeSegment: [
      "Execution Started"
    ],

    staticSegment: [
      "Class Metadata",
      "main() method"
    ],

    stack: [...stack],

    heap: [],

    output: [],

    log:
      "STACK SEGMENT → main() frame pushed into stack"
  });

  // User execution
  for (const event of events) {

    let currentLog = "";

    // Primitive
    if (event.type === "primitive") {

      variables[event.variable] =
        event.value;

      stack.push(
        `${event.variable} = ${event.value}`
      );

      currentLog =
        `STACK SEGMENT → Primitive variable ${event.variable} stored with value ${event.value}`;
    }

    // Object
    if (event.type === "object") {

      const address =
        `@0x${addressCounter++}`;

      variables[event.variable] =
        address;

      heap.push(
        `${address} → ${event.className} Object`
      );

      stack.push(
        `${event.variable} → ${address}`
      );

      currentLog =
        `HEAP SEGMENT → ${event.className} object created. STACK stores reference ${event.variable} → ${address}`;
    }

    // String
    if (event.type === "string") {

      const address =
        `@0x${addressCounter++}`;

      variables[event.variable] =
        event.value;

      heap.push(
        `${address} → ${event.value}`
      );

      stack.push(
        `${event.variable} → ${address}`
      );

      currentLog =
        `HEAP SEGMENT → String object created. STACK stores reference ${event.variable} → ${address}`;
    }

    // Output
    if (event.type === "output") {

      let printValue =
        event.value.trim();

      if (
        variables[printValue] !==
        undefined
      ) {

        printValue =
          variables[printValue];

      }

      printValue =
        printValue.replace(
          /\"/g,
          ""
        );

      output.push(
        `${printValue}`
      );

      currentLog =
        `OUTPUT CONSOLE → Printed value ${printValue}`;
    }

    timeline.push({

      codeSegment: [
        "Executing..."
      ],

      staticSegment: [
        "Class Metadata",
        "main() method"
      ],

      stack: [...stack],

      heap: [...heap],

      output: [...output],

      log: currentLog

    });

  }

  // Final step
  timeline.push({

    codeSegment: [
      "Execution Complete"
    ],

    staticSegment: [
      "Class Metadata"
    ],

    stack: [...stack],

    heap: [...heap],

    output: [...output],

    log:
      "JVM EXECUTION COMPLETED SUCCESSFULLY"

  });

  return timeline;
}