// StatusMessage — icke-route-komponent som tar emot props.
// Visar laddnings-, fel- eller tomt-tillstånd.
interface StatusMessageProps {
  type: "loading" | "error" | "empty";
  message: string;
}

function StatusMessage({ type, message }: StatusMessageProps) {
  const icons = { loading: "⏳", error: "⚠️", empty: "🅿️" };
  return (
    <div className="state">
      <div style={{ fontSize: "3rem" }}>{icons[type]}</div>
      <p>{message}</p>
    </div>
  );
}

export default StatusMessage;
