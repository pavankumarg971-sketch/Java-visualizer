"use client";

import { useState } from "react";

import CodeEditor from "../components/CodeEditor";
import MemoryPanel from "../components/MemoryPanel";
import DescriptionPanel from "../components/DescriptionPanel";
import { getSegmentDescriptions } from "../engine/descriptions";

import { executeJava } from "../engine/executionEngine";

export default function Home() {

  const [code, setCode] = useState(
`class Demo {
  public static void main(String[] args) {

    Student s1 = new Student();

    int age = 21;

    System.out.println(age);

  }
}`
  );

  const [codeSeg, setCodeSeg] =
    useState<string[]>([]);

  const [staticSeg, setStaticSeg] =
    useState<string[]>([]);

  const [stackSeg, setStackSeg] =
    useState<string[]>([]);

  const [heapSeg, setHeapSeg] =
    useState<string[]>([]);

  const [outputSeg, setOutputSeg] =
    useState<string[]>([]);

  const [logs, setLogs] =
    useState<string[]>([]);

  const wait = (ms:number) =>
    new Promise(resolve =>
      setTimeout(resolve, ms)
    );

  const run = async () => {

    const timeline =
      executeJava(code);

    // Reset everything
    setCodeSeg([]);
    setStaticSeg([]);
    setStackSeg([]);
    setHeapSeg([]);
    setOutputSeg([]);
    setLogs([]);

    // Step-by-step execution
    for (const frame of timeline) {

      setCodeSeg(
        frame.codeSegment || []
      );

      setStaticSeg(
        frame.staticSegment || []
      );

      setStackSeg(
        frame.stack || []
      );

      setHeapSeg(
        frame.heap || []
      );

      setOutputSeg(
        frame.output || []
      );

      setLogs(prev => [
        ...prev,
        frame.log
      ]);

      // Slow animation
      await wait(1500);

    }

  };

  return (

    <div className="p-6 bg-gradient-to-br from-slate-950 via-indigo-950 to-black text-white min-h-screen">

      <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-pink-400 to-violet-400 bg-clip-text text-transparent">
        Java JRE Runtime Visualizer
      </h1>

      <CodeEditor
        code={code}
        setCode={setCode}
      />

      <button
        onClick={run}
        className="mt-6 mb-6 px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-violet-500 font-bold"
      >
        RUN
      </button>

      <div className="grid grid-cols-2 gap-4">

        <MemoryPanel
          title="CODE SEGMENT"
          content={codeSeg}
        />

        <MemoryPanel
          title="STATIC SEGMENT"
          content={staticSeg}
        />

        <MemoryPanel
          title="STACK SEGMENT"
          content={stackSeg}
        />

        <MemoryPanel
          title="HEAP SEGMENT"
          content={heapSeg}
        />

        <MemoryPanel
          title="OUTPUT CONSOLE"
          content={outputSeg}
        />

        <MemoryPanel
          title="EXECUTION LOG"
          content={logs}
        />
       

      </div>
      

    </div>

  );
}