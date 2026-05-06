type Props = {
  code: string;
  setCode: any;
};

export default function CodeEditor({
  code,
  setCode,
}: Props) {
  return (
    <textarea
      value={code}
      onChange={(e) => setCode(e.target.value)}
      className="w-full h-60 bg-gradient-to-br from-slate-900 to-indigo-950 border border-cyan-400/40 rounded-2xl p-4 text-cyan-100 shadow-2xl"
    />
  );
}
