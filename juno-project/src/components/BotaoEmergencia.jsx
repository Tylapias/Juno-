export default function BotaoEmergencia({ onClick }) {
  return (
    <button
      className="button button-danger"
      onClick={onClick}
      style={{ width: "100%", marginTop: 10 }}
    >
      Emergência
    </button>
  );
}