"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { cambiarPassword, type EstadoCambio } from "./acciones";
import { cerrarSesion } from "../login/acciones";
import {
  Boton,
  CampoConEtiqueta,
  Entrada,
  ListaErrores,
  Panel,
} from "@/components/ui";
import { LARGO_MINIMO_PASSWORD } from "@/lib/validacion/esquemas";

const ESTADO_INICIAL: EstadoCambio = { errores: [] };

function BotonGuardar() {
  const { pending } = useFormStatus();
  return (
    <Boton type="submit" disabled={pending} className="w-full">
      {pending ? "Guardando…" : "Guardar contraseña"}
    </Boton>
  );
}

function BotonSalir() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="block w-full text-center text-sm text-acento hover:underline disabled:text-tinta-tenue disabled:no-underline"
    >
      {pending ? "Saliendo…" : "Salir sin cambiarla"}
    </button>
  );
}

export function FormularioCambio({ forzado }: { forzado: boolean }) {
  const [estado, accion] = useActionState(cambiarPassword, ESTADO_INICIAL);

  return (
    <Panel className="p-6">
      <form action={accion} className="space-y-4">
        <ListaErrores errores={estado.errores} />

        <CampoConEtiqueta
          etiqueta="Contraseña actual"
          htmlFor="actual"
          ayuda={forzado ? "Es su número de legajo." : undefined}
        >
          <Entrada
            id="actual"
            name="actual"
            type="password"
            autoComplete="current-password"
            autoFocus
            required
          />
        </CampoConEtiqueta>

        <CampoConEtiqueta
          etiqueta="Nueva contraseña"
          htmlFor="nueva"
          ayuda={`Mínimo ${LARGO_MINIMO_PASSWORD} caracteres. No puede ser su legajo.`}
        >
          <Entrada
            id="nueva"
            name="nueva"
            type="password"
            autoComplete="new-password"
            required
          />
        </CampoConEtiqueta>

        <CampoConEtiqueta etiqueta="Repetir nueva contraseña" htmlFor="confirmacion">
          <Entrada
            id="confirmacion"
            name="confirmacion"
            type="password"
            autoComplete="new-password"
            required
          />
        </CampoConEtiqueta>

        <BotonGuardar />
      </form>

      {/*
        Salida del atolladero. Va FUERA del <form> de arriba: un formulario
        anidado dentro de otro es HTML invalido.

        Cuando el cambio es obligatorio no hay camino hacia la aplicacion, pero
        si tiene que haber uno hacia afuera. Sin esto la persona quedaba
        atrapada las 8 horas que dura la cookie: el guard manda de / a
        /cambiar-password, y /login rebota a / porque la sesion sigue siendo
        valida. No debilita el cambio forzado -- para entrar hay que cambiarla
        igual; lo unico que permite es abandonar la sesion y volver al login.
      */}
      <div className="mt-4">
        {forzado ? (
          <form action={cerrarSesion}>
            <BotonSalir />
          </form>
        ) : (
          <Link
            href="/"
            className="block text-center text-sm text-acento hover:underline"
          >
            Cancelar
          </Link>
        )}
      </div>
    </Panel>
  );
}
