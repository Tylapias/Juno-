export default function Layout({ children, navbar }) {
  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      background: "#0d0d0d",
      minHeight: "100vh"
    }}>
      <div style={{
        width: "100%",
        maxWidth: "420px",
        background: "#121212",
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh"
      }}>
        <div style={{ flex: 1, padding: "16px" }}>
          {children}
        </div>

        {navbar}
      </div>
    </div>
  );
}