import { useEffect, useState } from "react";
import styled from "styled-components";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getAdminOverview } from "../../services/apiService";

const AdminPage = styled.main`
  min-height: 75vh;
  padding: 120px 24px 40px;
  color: #f8fafc;
`;

const AdminContent = styled.div`
  max-width: 1000px;
  margin: 0 auto;
`;

const AdminHeader = styled.div`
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

const UsersList = styled.div`
  display: grid;
  gap: 18px;
`;

const UserCard = styled.article`
  padding: 20px;
  border: 1px solid rgba(123, 111, 191, 0.35);
  border-radius: 14px;
  background: rgba(15, 23, 42, 0.92);
`;

const UserHeader = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding-bottom: 14px;
  border-bottom: 1px solid rgba(148, 163, 184, 0.18);

  strong {
    color: #a99cff;
    font-size: 1.1rem;
  }

  span {
    color: #cbd5e1;
  }
`;

const UserDetails = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  padding: 16px 0;
  color: #cbd5e1;
  font-size: 0.9rem;

  @media (max-width: 650px) {
    grid-template-columns: 1fr;
  }
`;

const Order = styled.div`
  padding: 14px 0 0;
  border-top: 1px solid rgba(148, 163, 184, 0.14);
  color: #cbd5e1;
  font-size: 0.9rem;
  line-height: 1.6;

  strong {
    color: #ffffff;
  }
`;

export default function AdminProfilePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    if (user?.role !== "admin") return;

    const loadOverview = async () => {
      try {
        const token = localStorage.getItem("wtech-token");
        const response = await getAdminOverview(token);
        setRecords(response.data || []);
      } catch (requestError) {
        setError(requestError.message || "No se pudo cargar la administración");
      } finally {
        setLoading(false);
      }
    };

    loadOverview();
  }, [user?.role]);

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "admin") return <Navigate to="/" replace />;

  return (
    <AdminPage>
      <AdminContent>
        <AdminHeader>
          <div>
            <h1>Administrar</h1>
            <p>Usuarios registrados, perfiles e historial de órdenes.</p>
          </div>
          <BackButton
            type="button"
            onClick={() => navigate(`/perfil/${encodeURIComponent(user.name)}`)}
          >
            Volver a mi perfil
          </BackButton>
        </AdminHeader>

        {loading && <p>Cargando información...</p>}
        {error && <div className="error-message">{error}</div>}
        {!loading && !error && records.length === 0 && (
          <p>No hay usuarios registrados.</p>
        )}

        <UsersList>
          {records.map(({ user: registeredUser, orders }) => (
            <UserCard key={registeredUser.id}>
              <UserHeader>
                <strong>{registeredUser.name || "Sin nombre"}</strong>
                <span>{registeredUser.email}</span>
              </UserHeader>
              <UserDetails>
                <span>Apellido: {registeredUser.surname || "-"}</span>
                <span>Edad: {registeredUser.age || "-"}</span>
                <span>Rol: {registeredUser.role}</span>
                <span>Verificado: {registeredUser.verified ? "Sí" : "No"}</span>
                <span>
                  Registro:{" "}
                  {registeredUser.createdAt
                    ? new Date(registeredUser.createdAt).toLocaleDateString(
                        "es-AR",
                      )
                    : "-"}
                </span>
                <span>Objetivo: {registeredUser.objetivoPrincipal || "-"}</span>
                <span>Actividad: {registeredUser.deportes || "-"}</span>
                <span>Calzado: {registeredUser.tipoCalzado || "-"}</span>
                <span>Visión: {registeredUser.dispositivosVision || "-"}</span>
                <span>Ecosistema: {registeredUser.ecosistema || "-"}</span>
                <span>Accesorios: {registeredUser.accesorios || "-"}</span>
                <span>Teléfono: {registeredUser.osTelefono || "-"}</span>
              </UserDetails>
              {(orders || []).map((order) => (
                <Order key={order._id || order.orderNumber}>
                  <strong>Orden #{order.orderNumber || "-"}</strong> ·{" "}
                  {order.createdAt
                    ? new Date(order.createdAt).toLocaleDateString("es-AR")
                    : "-"}{" "}
                  · Estado: {order.status || "pendiente"} · Total:{" "}
                  {Number(order.total || 0).toFixed(2)} eTH
                  <br />
                  {(order.items || [])
                    .map((item) => `${item.name} x${item.quantity}`)
                    .join(", ")}
                </Order>
              ))}
              {(!orders || orders.length === 0) && (
                <Order>Este usuario todavía no tiene órdenes.</Order>
              )}
            </UserCard>
          ))}
        </UsersList>
      </AdminContent>
    </AdminPage>
  );
}
