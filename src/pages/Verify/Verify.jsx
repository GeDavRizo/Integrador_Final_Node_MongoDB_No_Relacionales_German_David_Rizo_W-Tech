import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { RegisterFormContainer } from "../../components/auth/RegisterForm/RegisterFormStyles.js";

export default function VerifyPage() {
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState(searchParams.get("email") || "");
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const { verify, user, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    try {
      const data = await verify(email, code);
      setMessage(data.msg);
    } catch (verificationError) {
      setError(verificationError.message);
    }
  };

  return (
    <RegisterFormContainer>
      <div className="auth-container">
        <div className="auth-card">
          <h1>Verificar cuenta</h1>
          {message && <div className="success-message">{message}</div>}
          {error && <div className="error-message">{error}</div>}

          {!user ? (
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label htmlFor="email">Email registrado</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="verificationCode">Código de 6 dígitos</label>
                <input
                  id="verificationCode"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  value={code}
                  onChange={(event) =>
                    setCode(event.target.value.replace(/\D/g, ""))
                  }
                  required
                />
              </div>
              <button
                type="submit"
                className="auth-button"
                disabled={isLoading}
              >
                {isLoading ? "Verificando..." : "Verificar cuenta"}
              </button>
            </form>
          ) : (
            <button
              type="button"
              className="auth-button"
              onClick={() =>
                navigate(`/perfil/${encodeURIComponent(user.name)}`)
              }
            >
              Continuar a mi perfil
            </button>
          )}

          <p className="auth-link">
            ¿Ya verificaste tu cuenta? <Link to="/login">Inicia sesión</Link>
          </p>
        </div>
      </div>
    </RegisterFormContainer>
  );
}
