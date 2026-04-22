import Header from "../components/Header";
import { ocorrencias } from "../data/ocorrencias";

export default function Dashboard({ setPage }) {
  return (
    <>
      <Header setPage={setPage} />

      <div className="container">

        <h1>Painel de Monitoramento</h1>

        {/* INDICADORES */}
        <div className="grid" style={{ marginTop: "30px" }}>
          <div className="card">
            <h3>Ocorrências</h3>
            <p>{ocorrencias.length}</p>
          </div>

          <div className="card">
            <h3>Zonas críticas</h3>
            <p>3 áreas</p>
          </div>

          <div className="card">
            <h3>Check-ins</h3>
            <p>12 realizados</p>
          </div>
        </div>

        {/* HISTÓRICO */}
        <div style={{ marginTop: "50px" }}>
          <h2>Histórico recente</h2>

          {ocorrencias.map((o) => (
            <div key={o.id} className="card" style={{ marginTop: "10px" }}>
              <strong>{o.tipo}</strong>
              <p>{o.local}</p>
              <small>Risco: {o.risco}</small>
            </div>
          ))}
        </div>

        {/* BOTÃO EMERGÊNCIA */}
        <button
          className="button"
          style={{
            background: "#a83232",
            marginTop: "40px",
            width: "100%"
          }}
          onClick={() => {
            alert("🚨 Alerta enviado!\nLocalização simulada.\nContatos notificados.");
          }}
        >
          Emergência
        </button>

        {/* VOLTAR */}
        <button
          className="button"
          style={{ marginTop: "10px", width: "100%" }}
          onClick={() => setPage("home")}
        >
          ← Voltar
        </button>

      </div>
    </>
  );
}