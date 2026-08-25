import { useState } from "react";
import styled from "styled-components";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { createIssue } from "../../services/apiService";

const IssuesLayout = styled.main`
  min-height: 75vh;
  padding: 120px 24px 40px;
  color: #f8fafc;
`;

const IssuesContent = styled.div`
  max-width: 760px;
  margin: 0 auto;
`;

const IssuesHeader = styled.div`
  display: flex;
  align-items: start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;

  h1 {
    margin: 0 0 8px;
    font-size: 2rem;
  }

  p {
    margin: 0;
    color: #cbd5e1;
  }

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

const BackButton = styled.button`
  padding: 10px 16px;
  border: 1px solid rgba(169, 156, 255, 0.5);
  border-radius: 10px;
  background: rgba(123, 111, 191, 0.15);
  color: #e5e1ff;
  cursor: pointer;
`;

const IssueForm = styled.form`
  display: grid;
  gap: 10px;
  padding: 22px;
  border: 1px solid rgba(123, 111, 191, 0.35);
  border-radius: 14px;
  background: rgba(123, 111, 191, 0.08);

  input,
  textarea,
  select {
    width: 100%;
    box-sizing: border-box;
    padding: 10px 12px;
    border: 1px solid rgba(148, 163, 184, 0.3);
    border-radius: 8px;
    background: #ffffff;
    color: #172033;
    font: inherit;
  }

  textarea {
    min-height: 140px;
    resize: vertical;
  }

  button {
    padding: 11px 16px;
    border: 0;
    border-radius: 8px;
    background: #7b6fbf;
    color: #ffffff;
    font-weight: 700;
    cursor: pointer;
  }
`;

export default function IssuesPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [issue, setIssue] = useState({
    title: "",
    description: "",
    priority: 1,
  });
  const [issueMessage, setIssueMessage] = useState("");
  const [issueError, setIssueError] = useState("");
  const [issueLoading, setIssueLoading] = useState(false);

  const handleIssueSubmit = async (event) => {
    event.preventDefault();
    setIssueMessage("");
    setIssueError("");
    setIssueLoading(true);

    try {
      const token = localStorage.getItem("wtech-token");
      await createIssue(issue, token);
      setIssue({ title: "", description: "", priority: 1 });
      setIssueMessage("Issue creado correctamente en MongoDB.");
    } catch (requestError) {
      setIssueError(requestError.message || "No se pudo crear el issue");
    } finally {
      setIssueLoading(false);
    }
  };

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "admin") return <Navigate to="/" replace />;

  return (
    <IssuesLayout>
      <IssuesContent>
        <IssuesHeader>
          <div>
            <h1>Issues</h1>
            <p>Registra un problema para darle seguimiento desde MongoDB.</p>
          </div>
          <BackButton
            type="button"
            onClick={() => navigate("/perfil/gedav.dev")}
          >
            Volver a mi perfil
          </BackButton>
        </IssuesHeader>

        <IssueForm onSubmit={handleIssueSubmit}>
          <h2>Crear issue</h2>
          <input
            type="text"
            placeholder="Título del problema"
            value={issue.title}
            onChange={(event) =>
              setIssue({ ...issue, title: event.target.value })
            }
            required
          />
          <textarea
            placeholder="Describe el problema"
            value={issue.description}
            onChange={(event) =>
              setIssue({ ...issue, description: event.target.value })
            }
            required
          />
          <select
            value={issue.priority}
            onChange={(event) =>
              setIssue({ ...issue, priority: Number(event.target.value) })
            }
          >
            <option value={1}>Prioridad 1 - Baja</option>
            <option value={2}>Prioridad 2 - Media</option>
            <option value={3}>Prioridad 3 - Alta</option>
          </select>
          {issueMessage && <span>{issueMessage}</span>}
          {issueError && <span>{issueError}</span>}
          <button type="submit" disabled={issueLoading}>
            {issueLoading ? "Guardando..." : "Crear issue"}
          </button>
        </IssueForm>
      </IssuesContent>
    </IssuesLayout>
  );
}
