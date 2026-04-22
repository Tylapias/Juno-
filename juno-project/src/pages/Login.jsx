export default function Login({ setPage }) {
  return (
    <div className="container">
      <h2>Login</h2>

      <p>Simulação de acesso</p>

      <button
        className="button"
        onClick={() => setPage("dashboard")}
      >
        Entrar
      </button>

      <br /><br />

      <button
        className="button"
        onClick={() => setPage("home")}
      >
        ← Voltar
      </button>
    </div>
  );
}