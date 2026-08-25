/*
  Descripción: Página React que muestra la ruta /profileformikform.
  Funciones:
    - Componente React ProfileFormikForm.
    - Componente React ProfileFormikForm.
  Requiere:
    - Formik para formularios
    - Módulos locales del proyecto
    - styled-components para estilos
*/

import { Field, Formik, Form, useFormikContext } from "formik";
import { useState } from "react";
import styled from "styled-components";
import { useAuth } from "../../context/AuthContext";
import FormInput from "./FormInput";
import { initialValues } from "./initialValues";
import { validationSchema } from "./validationSchema";

const optionLists = {
  objetivoPrincipal: [
    {
      value: "control_actividad",
      label: "Controlar mi actividad diaria y pasos",
    },
    { value: "mejorar_rendimiento", label: "Mejorar el rendimiento deportivo" },
    {
      value: "monitorear_sueno",
      label: "Monitorear el sueño y reducir estrés",
    },
    { value: "control_peso", label: "Controlar el peso y calorías" },
    { value: "cuidar_salud", label: "Cuidar la salud general" },
  ],
  nivelActividad: [
    { value: "sedentario", label: "Sedentario" },
    { value: "ligero", label: "Ligero" },
    { value: "moderado", label: "Moderado" },
    { value: "intenso", label: "Intenso" },
  ],
  deportes: [
    { value: "running", label: "Running / Caminata" },
    { value: "ciclismo", label: "Ciclismo" },
    { value: "natacion", label: "Natación / Deportes acuáticos" },
    { value: "gimnasio", label: "Gimnasio / Musculación / Crossfit" },
    { value: "yoga", label: "Yoga / Pilates" },
    { value: "equipos", label: "Deportes de equipo" },
    { value: "trekking", label: "Trekking / Senderismo" },
    { value: "otro", label: "Otro" },
  ],
  tipoCalzado: [
    { value: "smart_sneakers", label: "Smart Sneakers" },
    { value: "cyber_boots", label: "Cyber Boots" },
    { value: "exostrides", label: "ExoStrides" },
    { value: "plantillas", label: "Plantillas inteligentes" },
    { value: "ninguno_calzado", label: "Ninguno / Tradicional" },
    { value: "otro", label: "Otro" },
  ],
  dispositivosVision: [
    { value: "oculus_vr", label: "Oculus VR" },
    { value: "smart_glass", label: "Smart Glass" },
    { value: "synthlenses", label: "SynthLenses" },
    { value: "plasma_visor", label: "Plasma Visor" },
    { value: "ninguno_vision", label: "Ninguno / No utilizo" },
    { value: "otro", label: "Otro" },
  ],
  ecosistema: [
    { value: "smart_foot", label: "Smart Foot" },
    { value: "neural_band", label: "Neural Band" },
    { value: "aura_patch", label: "Aura Patch" },
    { value: "bioglove", label: "BioGlove" },
    { value: "pulse_belt", label: "Pulse Belt" },
    { value: "ninguno_ecosistema", label: "Ninguno / Tradicional" },
    { value: "otro", label: "Otro" },
  ],
  accesorios: [
    { value: "holowatch", label: "HoloWatch" },
    { value: "smart_ring", label: "Smart Ring" },
    { value: "quantum_earbuds", label: "Quantum Earbuds" },
    { value: "cyberpack", label: "CyberPack" },
    { value: "otro", label: "Otro" },
  ],
  marcas: [
    { value: "apple", label: "Apple" },
    { value: "garmin", label: "Garmin" },
    { value: "samsung", label: "Samsung" },
    { value: "xiaomi", label: "Xiaomi / Redmi / Poco" },
    { value: "fitbit", label: "Fitbit" },
    { value: "huawei", label: "Huawei" },
    { value: "amazfit", label: "Amazfit" },
    { value: "suunto", label: "Suunto" },
    { value: "polar", label: "Polar" },
    { value: "coros", label: "Coros" },
    { value: "whoop", label: "Whoop" },
    { value: "oura", label: "Oura" },
  ],
  osTelefono: [
    { value: "android", label: "Android" },
    { value: "ios", label: "iOS" },
    { value: "otro", label: "Otro / No estoy seguro" },
  ],
};

const otherFields = {
  deportes: "Otro deporte o actividad",
  tipoCalzado: "Otro tipo de calzado",
  dispositivosVision: "Otro dispositivo de visión",
  ecosistema: "Otro ecosistema",
  accesorios: "Otro accesorio",
};

function OtherOptionInput({ fieldName }) {
  const { values } = useFormikContext();
  if (values[fieldName] !== "otro") return null;

  const customName = `${fieldName}Otro`;
  return (
    <Field
      name={customName}
      className="form-input"
      placeholder={otherFields[fieldName]}
      required
    />
  );
}

export default function ProfileFormikForm({ onSaved }) {
  const { user, updateProfile } = useAuth();
  const [saveError, setSaveError] = useState("");

  const formValues = { ...initialValues, ...(user || {}) };

  const handleSubmit = async (values, { setSubmitting }) => {
    setSaveError("");

    const age = Number(values.age);
    if (!Number.isInteger(age) || age < 18 || age > 99) {
      setSaveError("La edad debe ser un número entero entre 18 y 99");
      setSubmitting(false);
      return;
    }

    try {
      await updateProfile({ ...values, age });
      if (onSaved) onSaved();
    } catch (error) {
      setSaveError(error.message || "No se pudieron guardar los cambios");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={formValues}
      enableReinitialize
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <StyledForm>
          {saveError && (
            <div className="form-error save-error">{saveError}</div>
          )}
          <FormInput name="name" label="Nombre" />
          <FormInput name="surname" label="Apellido" />
          <FormInput name="age" label="Edad" asSelect>
            {Array.from({ length: 82 }, (_, index) => {
              const age = index + 18;
              return (
                <option key={age} value={age}>
                  {age} años
                </option>
              );
            })}
          </FormInput>
          <FormInput name="email" label="Correo electrónico" type="email" />

          <FormInput
            name="objetivoPrincipal"
            label="Objetivo principal"
            asSelect
          >
            {optionLists.objetivoPrincipal.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </FormInput>
          <FormInput name="nivelActividad" label="Nivel de actividad" asSelect>
            {optionLists.nivelActividad.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </FormInput>

          <FormInput
            name="deportes"
            label="Deporte o actividad favorita"
            asSelect
          >
            {optionLists.deportes.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </FormInput>
          <OtherOptionInput fieldName="deportes" />

          <FormInput name="tipoCalzado" label="Tipo de calzado" asSelect>
            {optionLists.tipoCalzado.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </FormInput>
          <OtherOptionInput fieldName="tipoCalzado" />

          <FormInput
            name="dispositivosVision"
            label="Dispositivo de visión"
            asSelect
          >
            {optionLists.dispositivosVision.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </FormInput>
          <OtherOptionInput fieldName="dispositivosVision" />

          <FormInput name="ecosistema" label="Ecosistema" asSelect>
            {optionLists.ecosistema.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </FormInput>
          <OtherOptionInput fieldName="ecosistema" />

          <FormInput name="accesorios" label="Accesorios" asSelect>
            {optionLists.accesorios.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </FormInput>
          <OtherOptionInput fieldName="accesorios" />

          <FormInput name="marcas" label="Marcas" asSelect>
            {optionLists.marcas.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </FormInput>

          <FormInput name="osTelefono" label="Sistema operativo" asSelect>
            {optionLists.osTelefono.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </FormInput>

          <button type="submit" disabled={isSubmitting} className="auth-button">
            {isSubmitting ? "Guardando..." : "Guardar cambios"}
          </button>
        </StyledForm>
      )}
    </Formik>
  );
}

const StyledForm = styled(Form)`
  display: grid;
  gap: 1rem;

  .profile-form-group {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .form-label {
    font-family: "Orbitron", sans-serif;
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #cbd5e1;
  }

  .form-input {
    width: 100%;
    padding: 10px 12px;
    border-radius: 10px;
    border: 1px solid rgba(148, 163, 184, 0.18);
    background: #ffffff;
    color: #0f172a;
    font-size: 1rem;
    outline: none;
    transition:
      box-shadow 0.2s ease,
      border-color 0.2s ease;
  }

  .form-input:focus {
    border-color: #7c3aed;
    box-shadow: 0 0 0 6px rgba(124, 58, 237, 0.06);
  }

  .form-error {
    color: #f87171;
    font-size: 0.875rem;
    min-height: 1.2rem;
  }

  button.auth-button {
    width: 100%;
    padding: 14px 16px;
    border-radius: 12px;
    border: none;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    font-size: 1rem;
    font-weight: 700;
    cursor: pointer;
    transition:
      transform 0.2s ease,
      box-shadow 0.2s ease,
      opacity 0.2s ease;
    margin-top: 0.5rem;
  }

  button.auth-button:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 12px 30px rgba(102, 126, 234, 0.25);
  }

  button.auth-button:disabled {
    opacity: 0.75;
    cursor: not-allowed;
  }
`;
