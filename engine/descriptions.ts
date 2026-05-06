export function getSegmentDescriptions(frame: any) {
  return {
    code: "The CODE SEGMENT contains compiled bytecode being executed by JVM.",
    
    static: "STATIC SEGMENT stores class metadata, static variables, and method definitions.",

    stack: `
STACK stores method frames and local variables.
Current variables:
${Object.keys(frame.stack || {}).join(", ") || "None"}
    `,

    heap: `
HEAP stores objects and dynamic memory.
Objects:
${Object.keys(frame.heap || {}).join(", ") || "None"}
    `,

    output: "OUTPUT shows values printed by System.out.println().",

    gc: `
Garbage Collector removes unused objects.
Collected objects:
${
  Object.entries(frame.heap || {})
    .filter(([_, v]: any) => v.collected)
    .map(([k]) => k)
    .join(", ") || "None"
}
    `
  };
}