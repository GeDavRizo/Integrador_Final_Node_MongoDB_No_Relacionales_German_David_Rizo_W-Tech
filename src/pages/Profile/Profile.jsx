/*
  Descripción: Página de perfil donde el usuario puede ver su información.
  Funciones:
    - getOptions
    - Componente React ProfilePage.
    - Componente React Profile.
  Requiere:
    - Módulos locales del proyecto
    - React
    - React Router
    - styled-components para estilos
*/

import styled from "styled-components";
import { useAuth } from "../../context/AuthContext";
import { useParams, Navigate, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import ProfileFormikForm from "../formik/ProfileFormikForm";
import { getApiOrders } from "../../services/apiService";

const optionLabels = {
  objetivoPrincipal: {
    control_actividad: "Controlar mi actividad diaria y pasos",
    mejorar_rendimiento: "Mejorar el rendimiento deportivo",
    monitorear_sueno: "Monitorear el sueño y reducir estrés",
    control_peso: "Controlar el peso y calorías",
    cuidar_salud: "Cuidar la salud general",
  },
  nivelActividad: {
    sedentario: "Sedentario",
    ligero: "Ligero",
    moderado: "Moderado",
    intenso: "Intenso",
  },
  deportes: {
    running: "Running / Caminata",
    ciclismo: "Ciclismo",
    natacion: "Natación / Deportes acuáticos",
    gimnasio: "Gimnasio / Musculación / Crossfit",
    yoga: "Yoga / Pilates",
    equipos: "Deportes de equipo",
    trekking: "Trekking / Senderismo",
    otro: "Otro",
  },
  tipoCalzado: {
    smart_sneakers: "Smart Sneakers",
    cyber_boots: "Cyber Boots",
    exostrides: "ExoStrides",
    plantillas: "Plantillas inteligentes",
    ninguno_calzado: "Ninguno / Tradicional",
    otro: "Otro",
  },
  dispositivosVision: {
    oculus_vr: "Oculus VR",
    smart_glass: "Smart Glass",
    synthlenses: "SynthLenses",
    plasma_visor: "Plasma Visor",
    ninguno_vision: "Ninguno / No utilizo",
    otro: "Otro",
  },
  ecosistema: {
    smart_foot: "Smart Foot",
    neural_band: "Neural Band",
    aura_patch: "Aura Patch",
    bioglove: "BioGlove",
    pulse_belt: "Pulse Belt",
    ninguno_ecosistema: "Ninguno / Tradicional",
    otro: "Otro",
  },
  accesorios: {
    holowatch: "HoloWatch",
    smart_ring: "Smart Ring",
    quantum_earbuds: "Quantum Earbuds",
    cyberpack: "CyberPack",
    otro: "Otro",
  },
  marcas: {
    apple: "Apple",
    garmin: "Garmin",
    samsung: "Samsung",
    xiaomi: "Xiaomi / Redmi / Poco",
    fitbit: "Fitbit",
    huawei: "Huawei",
    amazfit: "Amazfit",
    suunto: "Suunto",
    polar: "Polar",
    coros: "Coros",
    whoop: "Whoop",
    oura: "Oura",
  },
  osTelefono: {
    android: "Android",
    ios: "iOS",
    otro: "Otro / No estoy seguro",
  },
};

const ProfileSection = styled.section`
  max-width: 860px;
  margin: 0 auto;
  padding: 24px;
  border-radius: 24px;
  background: rgba(15, 23, 42, 0.92);
  border: 1px solid rgba(148, 163, 184, 0.16);
  box-shadow: 0 20px 80px rgba(15, 23, 42, 0.25);
`;

const FieldCard = styled.div`
  display: grid;
  gap: 8px;
  background: rgba(255, 255, 255, 0.04);
  padding: 18px;
  border-radius: 16px;
  border: 1px solid rgba(148, 163, 184, 0.18);
`;

const FieldLabel = styled.span`
  color: #94a3b8;
  font-weight: 600;
`;

const ViewSelect = styled.select`
  width: 100%;
  background: rgba(255, 255, 255, 0.96);
  color: #0f172a;
  border: 1px solid rgba(148, 163, 184, 0.55);
  border-radius: 12px;
  padding: 12px 14px;
  font-size: 1rem;
  appearance: none;
  cursor: default;

  option {
    color: #0f172a;
    background: #ffffff;
  }
`;

const ViewContainer = styled.div`
  display: grid;
  gap: 18px;
  margin-top: 18px;
`;

const ProfileColumns = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(320px, 0.85fr);
  gap: 24px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const ProfilePanel = styled.section`
  min-width: 0;
`;

const PanelTitle = styled.h2`
  margin: 0 0 16px;
  color: #f8fafc;
  font-size: 1.35rem;
`;

const OrderList = styled.div`
  display: grid;
  gap: 14px;
`;

const OrderCard = styled.article`
  padding: 16px;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.04);
`;

const OrderHeader = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: start;
  color: #f8fafc;

  strong {
    color: #a99cff;
  }

  span {
    color: #cbd5e1;
    font-size: 0.85rem;
    text-align: right;
  }
`;

const OrderItems = styled.ul`
  display: grid;
  gap: 8px;
  margin: 14px 0;
  padding: 0;
  list-style: none;
  color: #cbd5e1;
  font-size: 0.9rem;

  small {
    display: block;
    margin-top: 4px;
    color: #94a3b8;
    line-height: 1.4;
  }
`;

const OrderTotal = styled.p`
  margin: 0;
  color: #ffffff;
  font-weight: 700;
  text-align: right;
`;

function getOptions(key) {
  return Object.entries(optionLabels[key] || {}).map(([value, label]) => ({
    value,
    label,
  }));
}

function DisplaySelect({
  label,
  value,
  options,
  customValue,
  multiple = false,
}) {
  const displayOptions =
    typeof value === "string" &&
    value &&
    !options.some((option) => option.value === value)
      ? [...options, { value, label: value }]
      : options;

  const optionsWithCustomValue = displayOptions.map((option) =>
    option.value === "otro" && customValue
      ? { ...option, label: customValue }
      : option,
  );

  const toSingleValue = (rawValue) => {
    if (typeof rawValue === "string") {
      if (optionsWithCustomValue.some((option) => option.value === rawValue)) {
        return rawValue;
      }
      const matchedOption = optionsWithCustomValue.find(
        (option) => option.label === rawValue,
      );
      return matchedOption ? matchedOption.value : rawValue;
    }

    if (Array.isArray(rawValue)) {
      return rawValue.length > 0 ? rawValue : "";
    }

    return "";
  };

  const selectValue = multiple
    ? Array.isArray(value) && value.length > 0
      ? value
      : [""]
    : toSingleValue(value);

  return (
    <FieldCard>
      <FieldLabel>{label}</FieldLabel>
      <ViewSelect
        disabled
        multiple={multiple}
        size={multiple ? Math.min(6, optionsWithCustomValue.length + 1) : 1}
        value={selectValue}
      >
        <option value="">-- Selecciona --</option>
        {optionsWithCustomValue.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </ViewSelect>
    </FieldCard>
  );
}

export default function ProfilePage() {
  const { user } = useAuth();
  const { username } = useParams();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("wtech-token");
    if (!token) {
      setOrdersLoading(false);
      return;
    }

    const loadOrders = async () => {
      try {
        const data = await getApiOrders(token);
        setOrders(data.data || []);
      } catch (error) {
        setOrdersError(error.message || "No se pudieron cargar tus órdenes");
      } finally {
        setOrdersLoading(false);
      }
    };

    loadOrders();
  }, []);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const currentUsername = user.name || user.username || "";
  const requestedUsername = username ? decodeURIComponent(username) : "";

  if (!requestedUsername || requestedUsername !== currentUsername) {
    return (
      <Navigate to={`/perfil/${encodeURIComponent(currentUsername)}`} replace />
    );
  }

  return (
    <main style={{ padding: "120px 24px 40px", minHeight: "75vh" }}>
      <ProfileSection>
        <h1 style={{ marginBottom: 12, fontSize: "2rem", color: "#f8fafc" }}>
          Mi Perfil
        </h1>
        <p style={{ marginBottom: 8, color: "#cbd5e1" }}>
          Bienvenido{currentUsername ? `, ${currentUsername}` : ""}. Aquí puedes
          ver y editar tu información de cuenta.
        </p>

        <div style={{ marginTop: 18 }}>
          <button
            onClick={() => setEditing((v) => !v)}
            className="auth-button"
            style={{
              marginRight: 12,
              padding: "10px 18px",
              borderRadius: 10,
              fontSize: 16,
              background: "linear-gradient(135deg,#7B6FBF 0%,#4F46E5 100%)",
            }}
          >
            {editing ? "Ver perfil" : "Editar perfil"}
          </button>
          {user.role === "admin" && (
            <span>
              <button
                type="button"
                onClick={() => navigate("/perfil/gedav.dev/admin")}
                className="auth-button"
                style={{
                  padding: "10px 18px",
                  borderRadius: 10,
                  fontSize: 16,
                  background: "linear-gradient(135deg,#a855f7 0%,#7c3aed 100%)",
                }}
              >
                Administrar
              </button>
              <button
                type="button"
                onClick={() => navigate("/perfil/gedav.dev/issues")}
                className="auth-button"
                style={{
                  marginLeft: 12,
                  padding: "10px 18px",
                  borderRadius: 10,
                  fontSize: 16,
                  background: "linear-gradient(135deg,#ec4899 0%,#be185d 100%)",
                }}
              >
                Crear Issues
              </button>
            </span>
          )}
        </div>

        <ProfileColumns>
          <ProfilePanel>
            <PanelTitle>
              {editing ? "Editar perfil" : "Datos de mi perfil"}
            </PanelTitle>
            {editing ? (
              <ProfileFormikForm onSaved={() => setEditing(false)} />
            ) : (
              <ViewContainer>
                <FieldCard>
                  <FieldLabel>Nombre de usuario</FieldLabel>
                  <span style={{ fontSize: "1.05rem", color: "#f8fafc" }}>
                    {currentUsername || "-"}
                  </span>
                </FieldCard>
                <FieldCard>
                  <FieldLabel>Nombre</FieldLabel>
                  <span style={{ fontSize: "1.05rem", color: "#f8fafc" }}>
                    {user?.name || "-"}
                  </span>
                </FieldCard>
                <FieldCard>
                  <FieldLabel>Apellido</FieldLabel>
                  <span style={{ fontSize: "1.05rem", color: "#f8fafc" }}>
                    {user?.surname || "-"}
                  </span>
                </FieldCard>
                <FieldCard>
                  <FieldLabel>Edad</FieldLabel>
                  <span style={{ fontSize: "1.05rem", color: "#f8fafc" }}>
                    {user?.age || "-"}
                  </span>
                </FieldCard>
                <FieldCard>
                  <FieldLabel>Email</FieldLabel>
                  <span style={{ fontSize: "1.05rem", color: "#f8fafc" }}>
                    {user?.email || "-"}
                  </span>
                </FieldCard>
                <FieldCard>
                  <FieldLabel>Usuario creado</FieldLabel>
                  <span style={{ fontSize: "1.05rem", color: "#f8fafc" }}>
                    {user?.createdAt
                      ? new Date(user.createdAt).toLocaleDateString()
                      : "-"}
                  </span>
                </FieldCard>

                <DisplaySelect
                  label="Objetivo principal"
                  value={user?.objetivoPrincipal || ""}
                  options={getOptions("objetivoPrincipal")}
                />
                <DisplaySelect
                  label="Nivel de actividad física"
                  value={user?.nivelActividad || ""}
                  options={getOptions("nivelActividad")}
                />
                <DisplaySelect
                  label="Deporte o actividad favorita"
                  value={user?.deportes || ""}
                  options={getOptions("deportes")}
                  customValue={user?.deportesOtro}
                />
                <DisplaySelect
                  label="Tipo de calzado inteligente de interés"
                  value={user?.tipoCalzado || ""}
                  options={getOptions("tipoCalzado")}
                  customValue={user?.tipoCalzadoOtro}
                />

                <DisplaySelect
                  label="Dispositivos de visión tecnológica"
                  value={user?.dispositivosVision || ""}
                  options={getOptions("dispositivosVision")}
                  customValue={user?.dispositivosVisionOtro}
                />

                <DisplaySelect
                  label="Ecosistema Fitness avanzado"
                  value={user?.ecosistema || ""}
                  options={getOptions("ecosistema")}
                  customValue={user?.ecosistemaOtro}
                />

                <DisplaySelect
                  label="Accesorios y relojes"
                  value={user?.accesorios || ""}
                  options={getOptions("accesorios")}
                  customValue={user?.accesoriosOtro}
                />

                <DisplaySelect
                  label="Sistema operativo de tu teléfono"
                  value={user?.osTelefono || ""}
                  options={getOptions("osTelefono")}
                />

                <DisplaySelect
                  label="Marcas de preferencia"
                  value={user?.marcas || ""}
                  options={getOptions("marcas")}
                />
              </ViewContainer>
            )}
          </ProfilePanel>

          <ProfilePanel>
            <PanelTitle>Historial de órdenes</PanelTitle>
            {ordersLoading && <FieldLabel>Cargando tus órdenes...</FieldLabel>}
            {ordersError && <div className="error-message">{ordersError}</div>}
            {!ordersLoading && !ordersError && orders.length === 0 && (
              <FieldLabel>Aún no realizaste ninguna compra.</FieldLabel>
            )}
            <OrderList>
              {orders.map((order) => (
                <OrderCard key={order._id || order.orderNumber}>
                  <OrderHeader>
                    <strong>#{order.orderNumber || "Sin número"}</strong>
                    <span>
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleDateString("es-AR")
                        : "Fecha no disponible"}
                      <br />
                      Estado: {order.status || "pendiente"}
                    </span>
                  </OrderHeader>
                  <OrderItems>
                    {(order.items || []).map((item, index) => (
                      <li key={`${order._id}-${index}`}>
                        <strong>{item.name}</strong> x{item.quantity} ·{" "}
                        {Number(item.price || 0).toFixed(2)} eTH
                        {item.description && <small>{item.description}</small>}
                      </li>
                    ))}
                  </OrderItems>
                  <OrderTotal>
                    Total: {Number(order.total || 0).toFixed(2)} eTH
                  </OrderTotal>
                </OrderCard>
              ))}
            </OrderList>
          </ProfilePanel>
        </ProfileColumns>
      </ProfileSection>
    </main>
  );
}
