import MemoryPanel from "./MemoryPanel";
export default function StaticView({ data }: any) {
  return <MemoryPanel title="STATIC" content={data} />;
}
