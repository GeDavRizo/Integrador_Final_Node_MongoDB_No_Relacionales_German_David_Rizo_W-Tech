/*
  Descripción: Página React que muestra la ruta /validationschema.
  Funciones:
    - validationSchema
  Requiere:
    - Yup para validación
*/

import * as Yup from "yup";

export const validationSchema = Yup.object({
  name: Yup.string().required("Nombre es requerido"),
  surname: Yup.string().required("Apellido es requerido"),
  age: Yup.number()
    .typeError("Edad debe ser un número")
    .integer("La edad debe ser un número entero")
    .min(18, "Debes tener al menos 18 años")
    .max(99, "Ingresa una edad válida")
    .required("Edad es requerida"),
  email: Yup.string().email("Email inválido").required("Email es requerido"),
  objetivoPrincipal: Yup.string().required("Selecciona un objetivo"),
  nivelActividad: Yup.string().required("Selecciona un nivel de actividad"),
  deportes: Yup.string().required("Selecciona un deporte o actividad"),
  deportesOtro: Yup.string().when("deportes", {
    is: "otro",
    then: (schema) => schema.required("Especifica el deporte o actividad"),
  }),
  tipoCalzado: Yup.string().required("Selecciona un tipo de calzado"),
  tipoCalzadoOtro: Yup.string().when("tipoCalzado", {
    is: "otro",
    then: (schema) => schema.required("Especifica el tipo de calzado"),
  }),
  dispositivosVision: Yup.string().required(
    "Selecciona un dispositivo de visión",
  ),
  dispositivosVisionOtro: Yup.string().when("dispositivosVision", {
    is: "otro",
    then: (schema) => schema.required("Especifica el dispositivo de visión"),
  }),
  ecosistema: Yup.string().required("Selecciona un ecosistema"),
  ecosistemaOtro: Yup.string().when("ecosistema", {
    is: "otro",
    then: (schema) => schema.required("Especifica el ecosistema"),
  }),
  accesorios: Yup.string().required("Selecciona un accesorio"),
  accesoriosOtro: Yup.string().when("accesorios", {
    is: "otro",
    then: (schema) => schema.required("Especifica el accesorio"),
  }),
  marcas: Yup.string().required("Selecciona una marca"),
  osTelefono: Yup.string().required("Selecciona un sistema operativo"),
});
