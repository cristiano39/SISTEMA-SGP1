import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // simula login (sem backend)
    localStorage.setItem("token", "fake-token");

    // vai direto para a tela de templates
    navigate("/template");
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleLogin} style={styles.form}>
        <h2>Login (desativado)</h2>

        <input
          type="text"
          placeholder="Usuário"
          disabled
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Senha"
          disabled
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Entrar
        </button>

        <p style={{ marginTop: 10, color: "#555" }}>
          Login temporariamente desativado para testes
        </p>
      </form>
    </div>
  );
};

export default Login;

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f2f2f2",
  },
  form: {
    background: "#fff",
    padding: "30px",
    borderRadius: "8px",
    width: "300px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
  },
  input: {
    marginBottom: "15px",
    padding: "10px",
    fontSize: "16px",
  },
  button: {
    padding: "10px",
    fontSize: "16px",
    cursor: "pointer",
  },
};
