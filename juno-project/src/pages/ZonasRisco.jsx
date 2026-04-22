import Header from "../components/Header";

export default function ZonasRisco({ setPage }) {
  return (
    <>
      <Header setPage={setPage} />

      <div className="container">
        <h1>Mapa de risco</h1>

        {/* MAPA */}
        <div
          style={{
            height: "250px",
            borderRadius: "12px",
            background: "#1c1c1c",
            position: "relative",
            overflow: "hidden",
            marginTop: "20px"
          }}
        >
          {/* grade */}
          <div
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              backgroundImage:
                "linear-gradient(#2a2a2a 1px, transparent 1px), linear-gradient(90deg, #2a2a2a 1px, transparent 1px)",
              backgroundSize: "40px 40px"
            }}
          />

          {/* sua localização */}
          <div
            style={{
              width: 12,
              height: 12,
              background: "#8b6f47",
              borderRadius: "50%",
              position: "absolute",
              top: "50%",
              left: "50%",
              boxShadow: "0 0 10px #8b6f47"
            }}
          />

          {/* risco alto */}
          <div
            style={{
              width: 12,
              height: 12,
              background: "red",
              borderRadius: "50%",
              position: "absolute",
              top: "30%",
              left: "70%",
              boxShadow: "0 0 10px red"
            }}
          />

          {/* risco médio */}
          <div
            style={{
              width: 12,
              height: 12,
              background: "orange",
              borderRadius: "50%",
              position: "absolute",
              top: "60%",
              left: "30%",
              boxShadow: "0 0 10px orange"
            }}
          />

          {/* seguro */}
          <div
            style={{
              width: 12,
              height: 12,
              background: "green",
              borderRadius: "50%",
              position: "absolute",
              top: "20%",
              left: "40%",
              boxShadow: "0 0 10px green"
            }}
          />
        </div>

        {/* LEGENDA */}
        <div style={{ marginTop: "20px" }}>
          <h3>Legenda</h3>
          <p>🔴 Alto risco</p>
          <p>🟡 Médio risco</p>
          <p>🟢 Seguro</p>
          <p>🟤 Sua localização</p>
        </div>

        {/* BOTÃO VOLTAR */}
        <button
          className="button"
          style={{ marginTop: "30px", width: "100%" }}
          onClick={() => setPage("home")}
        >
          ← Voltar
        </button>
      </div>
    </>
  );
}