import MemoryPanel from "./MemoryPanel";
export default function HeapView({ data }: any) {
  return <MemoryPanel title="HEAP" content={data} />;
}
