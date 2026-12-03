import type { APIRoute } from "astro";
import datosLuz from "../../../public/datos/precios_luz_hoy.json";

export const GET: APIRoute = () => {
  return new Response(
    JSON.stringify({
      generadoEl: datosLuz.generadoEl,
      fechaHoy: datosLuz.hoy?.fecha ?? null,
      tieneManana: Boolean(datosLuz.manana)
    }),
    {
      headers: {
        "Content-Type": "application/json; charset=utf-8"
      }
    }
  );
};
