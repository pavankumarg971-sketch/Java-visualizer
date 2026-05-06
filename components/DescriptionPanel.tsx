"use client";

export default function DescriptionPanel({ descriptions }: any) {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-slate-900 text-white p-4 border-t border-gray-700 z-50">

      <div className="grid grid-cols-3 gap-4 text-sm">

        <div>
          <h3 className="text-cyan-400 font-bold">CODE</h3>
          <p>{descriptions.code}</p>
        </div>

        <div>
          <h3 className="text-purple-400 font-bold">STATIC</h3>
          <p>{descriptions.static}</p>
        </div>

        <div>
          <h3 className="text-green-400 font-bold">STACK</h3>
          <p>{descriptions.stack}</p>
        </div>

        <div>
          <h3 className="text-pink-400 font-bold">HEAP</h3>
          <p>{descriptions.heap}</p>
        </div>

        <div>
          <h3 className="text-yellow-400 font-bold">OUTPUT</h3>
          <p>{descriptions.output}</p>
        </div>

        <div>
          <h3 className="text-red-400 font-bold">GC</h3>
          <p>{descriptions.gc}</p>
        </div>

      </div>

    </div>
  );
}