### **Documento de Requerimientos de Producto (PRD): Looksy MVP v1.0**

| **Proyecto:**            | Looksy - Directorio de Servicios de Belleza (MVP) |
| :----------------------- | :------------------------------------------------ |
| **Autor:**               | Natalia Chica Rodriguez                           |
| **Estado:**              | **Aprobado para Desarrollo**                      |
| **Fecha:**               | 20 de agosto de 2025                              |
| **Objetivo de Entrega:** | 21 de agosto de 2025 (1 día de desarrollo)        |

### 1. Resumen Ejecutivo

Este documento define los requerimientos para la versión MVP de **Looksy**, una plataforma web concebida como un **directorio público de servicios de belleza**. El objetivo principal de este MVP es validar la hipótesis fundamental del proyecto: *¿Existe una necesidad real de una plataforma centralizada para que los usuarios encuentren proveedores de servicios de belleza locales?*

Para lograr un lanzamiento en 24 horas, el alcance se reduce drásticamente a la funcionalidad más esencial: permitir que los proveedores publiquen sus servicios y que los clientes los descubran y contacten por fuera de la plataforma.

### 2. Problema a Solucionar

Los proveedores de servicios de belleza (independientes y pequeños negocios) carecen de un canal digital especializado para promocionarse, mientras que los clientes enfrentan un mercado fragmentado (redes sociales, recomendaciones) para encontrar servicios confiables. Este MVP aborda el primer paso de la solución: **la visibilidad y el descubrimiento**.

### 3. Objetivos y Métricas de Éxito

| Objetivo                                                                                         | Métrica de Éxito Clave (a medir en la primera semana)               |
| :----------------------------------------------------------------------------------------------- | :------------------------------------------------------------------ |
| **Validar la oferta:** Confirmar que los proveedores están dispuestos a usar la plataforma.      | **≥ 10 servicios publicados** por al menos 5 proveedores distintos. |
| **Validar la demanda:** Medir el interés inicial de los clientes potenciales.                    | **≥ 100 visitantes únicos** al sitio web.                           |
| **Eficiencia técnica:** Demostrar la viabilidad del stack tecnológico para un desarrollo rápido. | **Despliegue exitoso en producción en ≤ 24 horas.**                 |

### 4. Alcance del MVP

#### 4.1. Funcionalidades Incluidas (En Alcance)

*   **Autenticación de Usuarios:** Sistema de registro e inicio de sesión único para todos los usuarios.
*   **Publicación de Servicios:** Un formulario protegido donde un usuario autenticado puede crear una publicación de servicio.
*   **Listado Público de Servicios:** Una página de inicio que muestra todos los servicios publicados en orden cronológico inverso (el más nuevo primero).
*   **Visualización de Contacto:** Al interactuar con una tarjeta de servicio, el usuario puede ver la información de contacto del proveedor.

#### 4.2. Funcionalidades Excluidas (Fuera de Alcance)

Para garantizar la entrega en 1 día, las siguientes funcionalidades se posponen explícitamente para futuras versiones:

*   **NO** sistema de agendamiento de citas.
*   **NO** perfiles de usuario o de negocio.
*   **NO** sistema de reseñas, calificaciones o comentarios.
*   **NO** procesamiento de pagos.
*   **NO** mensajería interna.
*   **NO** búsqueda avanzada o filtros (por ubicación, precio, etc.).
*   **NO** verificación de proveedores.
*   **NO** edición o eliminación de servicios publicados (la simplicidad es clave).

### 5. Flujos de Usuario

#### 5.1. Flujo del Proveedor de Servicios

1.  El usuario llega a la página de inicio de Looksy.
2.  Hace clic en "Registrarse" y crea una cuenta con su correo y contraseña.
3.  Inicia sesión y ve un botón "Publicar Servicio" en la navegación.
4.  Al hacer clic, es dirigido a un formulario simple.
5.  Completa los campos del servicio y hace clic en "Publicar".
6.  Es redirigido a la página de inicio, donde ve su servicio listado en la parte superior.

#### 5.2. Flujo del Cliente

1.  El usuario llega a la página de inicio de Looksy.
2.  Navega por la lista de servicios disponibles.
3.  Encuentra un servicio de su interés y hace clic en la tarjeta.
4.  La tarjeta se expande o muestra un modal con la información de contacto (ej. número de WhatsApp).
5.  El usuario copia la información y contacta al proveedor **por fuera de la plataforma Looksy**.

### 6. Requerimientos Funcionales Detallados

#### 6.1. Autenticación (BetterAuth)

*   Las páginas de Registro (`/register`) e Inicio de Sesión (`/login`) deben ser funcionales.
*   La página para publicar un servicio (`/publicar-servicio`) debe ser una ruta protegida, redirigiendo a `/login` si el usuario no está autenticado.
*   La barra de navegación debe mostrar "Iniciar Sesión" / "Registrarse" para usuarios no autenticados.
*   La barra de navegación debe mostrar "Publicar Servicio" y "Cerrar Sesión" para usuarios autenticados.

#### 6.2. Formulario de Creación de Servicio

Debe contener los siguientes campos:

| Campo                   | Tipo de Input     | Validación                     | Notas                                                                       |
| :---------------------- | :---------------- | :----------------------------- | :-------------------------------------------------------------------------- |
| Título del Servicio     | Texto             | Requerido, máx. 100 caracteres | Ej: "Manicura y Pedicura a Domicilio"                                       |
| Descripción             | Área de texto     | Requerido, máx. 300 caracteres | Ej: "Servicio completo de uñas en la comodidad de tu hogar."                |
| Categoría               | Select (Dropdown) | Requerido                      | Opciones predefinidas: `Uñas`, `Cabello`, `Maquillaje`, `Cuidado Facial`.   |
| Información de Contacto | Texto             | Requerido                      | Ej: "WhatsApp: +57 300 123 4567". El texto de ayuda debe indicar qué poner. |

#### 6.3. Listado de Servicios (Página de Inicio)

*   La página debe obtener y mostrar todos los servicios de la base de datos.
*   Los servicios deben mostrarse como una cuadrícula (grid) de tarjetas.
*   Cada tarjeta debe mostrar: Título, Categoría y Descripción.
*   La interacción del usuario (clic) en una tarjeta debe revelar la "Información de Contacto".

### 7. Requerimientos No Funcionales

*   **Diseño:** Debe ser responsivo y funcional en dispositivos móviles (Mobile-First).
*   **Rendimiento:** El tiempo de carga inicial de la página de inicio debe ser inferior a 3 segundos.
*   **Seguridad:** Las contraseñas deben ser hasheadas (gestionado por BetterAuth). Se deben evitar vulnerabilidades básicas como XSS.

### 8. Stack Tecnológico

*   **Framework:** Next.js (con App Router)
*   **Base de Datos:** PostgreSQL
*   **ORM:** Drizzle ORM
*   **Autenticación:** BetterAuth
*   **UI:** Componentes de Shadcn/UI o similar para agilizar el desarrollo.

### 9. Suposiciones

*   El equipo de desarrollo tiene acceso y credenciales para una instancia de PostgreSQL y una cuenta de AWS.
*   Los usuarios iniciales se sentirán cómodos contactando a los proveedores a través de métodos externos como WhatsApp.
*   No se requiere un diseño de UI/UX complejo; un diseño limpio y funcional es suficiente para el MVP.
