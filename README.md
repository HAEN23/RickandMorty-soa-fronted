# 🛸 Rick and Morty SOA - Frontend Client

Este repositorio contiene la aplicación cliente (Frontend) del proyecto de Arquitectura Orientada a Servicios (SOA). Su función es proporcionar una interfaz de usuario interactiva y responsiva para visualizar el catálogo de personajes, consumiendo los datos a través del API Gateway del sistema.

## Características Principales

* **Interfaz de Usuario Reactiva:** Construida con componentes modulares de React (`CharacterCard`, `Spinner`, `ErrorAlert`) para gestionar la visualización de datos, estados de carga y manejo de errores.
* **Consumo de Servicios:** Integración limpia con el backend/gateway a través de una capa de servicios HTTP aislada (`src/services/api.ts`).
* **Tipado Seguro:** Implementación estricta de TypeScript con interfaces personalizadas (`src/interfaces/character.ts`) para garantizar que la estructura de los personajes coincida con la respuesta de la API.
* **Renderizado Moderno:** Aprovecha el poder de Next.js y su App Router para una navegación y renderizado eficientes.

##  Stack Tecnológico

* **Framework Web:** [Next.js](https://nextjs.org/) (Usando App Router)
* **Librería UI:** React
* **Lenguaje:** [TypeScript](https://www.typescriptlang.org/)
* **Estilos:** CSS (Globales integrados en `globals.css`) y configuraciones de PostCSS.

##  Estructura del Código Source (`src/`)

El proyecto sigue una organización clara y orientada a componentes:

```text
├── src/
│   ├── app/                 # Vistas principales y layout (App Router de Next.js)
│   ├── components/          # Componentes reutilizables de UI (Tarjetas, Spinners, Alertas)
│   ├── interfaces/          # Definición de tipos de TypeScript (Modelos de datos)
│   └── services/            # Lógica de conexión y peticiones HTTP hacia el API Gateway
