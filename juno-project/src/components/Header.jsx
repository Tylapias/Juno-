export default function Header({ setPage }) {
  return (
    <div className="header">
      <h3>Juno</h3>

      <button onClick={() => setPage("login")} className="button">
        Entrar
      </button>
    </div>
  );
}