# Whetstone — Landing + Waitlist

Landing page y waitlist de **Whetstone**, un AI-graded interview trainer.
Público objetivo: devs preparándose para entrevistas técnicas.

Es un proyecto de portfolio: estándares senior pero **proporcionales a una
landing**. No lleva el aparato completo de una app (sin auth, sin DB propia).

## Stack

- **Next.js** (App Router)
- **TypeScript**
- **Tailwind CSS**

## Golden rule — secretos de Airtable nunca en el cliente

El **Airtable Personal Access Token** y el **Base ID** NUNCA llegan al cliente.

- El form de waitlist envía a una **API route server-side** (`src/app/api/...`)
  que habla con Airtable con el token escondido del lado del servidor.
- **Nunca** usar el prefijo `NEXT_PUBLIC_` para el token ni el base ID.
  Cualquier variable `NEXT_PUBLIC_*` se inlinea en el bundle del browser.

## Convención de commits

- **Conventional Commits**: `type(scope): subject`
- Modo **imperativo** ("add", no "added"/"adds")
- **Scoped** cuando aplique
- **Sin** footer `Co-Authored-By`
- Commits **atómicos** (un cambio lógico por commit)

## Nota operativa

No editar `.env.local` durante una sesión activa de Claude Code: el
file-tracking puede filtrar secretos al contexto. Usar `.env.example` como
plantilla; las variables reales van en `.env.local` (ignorado por git).
