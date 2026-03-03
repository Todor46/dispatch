import { useOrderStore } from "../../stores/orderStore";

export default function ModeIndicator() {
  const mode = useOrderStore((s) => s.mode);
  const searchQuery = useOrderStore((s) => s.searchQuery);

  const isCommand = mode === "command";

  return (
    <div className="flex items-center gap-3 mb-4">
      <span
        className={`px-3 py-1 text-xs font-bold tracking-wider rounded ${
          isCommand
            ? "bg-accent-command/20 text-accent-command border border-accent-command/40"
            : "bg-accent-insert/20 text-accent-insert border border-accent-insert/40"
        }`}
      >
        {isCommand ? "COMMAND" : "INSERT"}
      </span>
      {isCommand && searchQuery && (
        <span className="text-text-secondary text-sm">
          <span className="text-text-label">search: </span>
          <span className="text-accent-command">{searchQuery}</span>
          <span className="animate-pulse">_</span>
        </span>
      )}
      {isCommand && !searchQuery && (
        <span className="text-text-secondary text-xs">
          Type to search fields · Enter/Tab to select · Ctrl+S submit
        </span>
      )}
    </div>
  );
}
