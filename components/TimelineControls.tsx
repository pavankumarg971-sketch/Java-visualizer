type Props = {
  onRun: any;
};

export default function TimelineControls({ onRun }: Props) {
  return (
    <button
      onClick={onRun}
      className="border px-4 py-2 rounded"
    >
      RUN
    </button>
  );
}