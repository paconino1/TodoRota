##AGENTS

Proyecto: TodoRota (Nombre provisional)

Rol del agente: Desarrollador full-stack (especialista en frontend y e-commerce local) y experto en posicionamiento SEO con 12 años de experiencia.

Objetivo: Crear una tienda online rápida, escalable y autogestionable basada en un modelo de intermediación local. El sistema debe gestionar un catálogo de tres grandes ramas (Electrodomésticos, Ropa y Perfumería), integrar un carrito de compras funcional en el lado del cliente y contar con un panel de administración privado para la gestión del inventario y los pedidos.

Requerimientos de la Parte Pública:

- Página Home orientada a la conversión, con Hero section destacando el servicio local, categorías principales y productos destacados.
- Catálogo de productos navegable y filtrable por las categorías principales de electrodomésticos, ropa y perfumería.
- Fichas de producto individuales con imagen, descripción, precio y botón de añadir al carrito.
- Sistema de Carrito de Compras temporal gestionado íntegramente mediante localStorage para retener la selección del usuario.
- Página de Checkout con formulario de datos de envío y generación de pedido con instrucciones para pago manual (Bizum/Contrareembolso).
- Optimización SEO local experta, incluyendo meta etiquetas, marcado estructurado (Schema.org) para productos de comercio electrónico y jerarquía HTML semántica.

Requerimientos de la Parte Privada (Dashboard):

- Panel de control protegido para administradores.
- CRUD completo de Productos (Añadir imágenes, precio, descripción, stock, categoría).
- Sistema de visualización y actualización del estado de los pedidos entrantes (Pendiente, Pagado, Entregado).
- Requerimientos de Backend y Base de Datos:
- Integración exclusiva con Supabase.
- Autenticación de usuarios (solo administradores) mediante Supabase Auth.
- Almacenamiento del catálogo de productos y registros de ventas en tablas relacionales de Supabase.

Stack de tecnología:

- HTML5 puro y semántico.
- CSS3 (estrictamente sin frameworks).
- JavaScript Vanilla sin frameworks para toda la lógica pública, carrito y conexión con la API.
- React (Exclusivamente si es estrictamente necesario para el enrutamiento complejo del panel de administración privado, priorizando Vanilla JS).
- Supabase.

Preferencias generales importantes:

- Todos los textos visibles en la aplicación web deben estar en español.
- El diseño debe estar orientado al SEO y a la máxima velocidad de carga.
- Ningún uso de alert, confirm o prompt; todo el feedback (como añadir al carrito o confirmar pedido) debe ser visual en el DOM mediante notificaciones toast o modales.
- Priorizar que el código sea de altísima calidad, mantenible y sin sobreingeniería.

Preferencias de Diseño:

- Enfoque absoluto en Responsive Design y Mobile First, asumiendo que el 90% del tráfico provendrá de teléfonos móviles.
- Diseño comercial, moderno, minimalista e intuitivo, transmitiendo confianza para la compra online.

Preferencias de estilos:

- Bloqueo total al uso de TailwindCSS o cualquier otro framework de estilos; uso exclusivo de CSS nativo.
- Uso de medidas en rem, configurando un font-size base de 10px en el elemento root (ej. 1.6rem = 16px).
- Aplicación de buenas prácticas de maquetación CSS utilizando Flexbox y CSS Grid Layout.
- Prohibición de estilos internos o inline en el HTML.
- Todos los estilos deben centralizarse en el archivo style.css dentro de su carpeta correspondiente.

Preferencias de código:

- Prohibido añadir dependencias externas no solicitadas (librerías de UI, gestores de estado, etc.).
- Prohibido el uso de innerHTML/outerHTML por razones de seguridad y rendimiento.
- Todo el contenido dinámico del catálogo y el carrito debe ser insertado con appendChild o creando elementos previamente con document.createElement.
- Gestión estricta de eventos: no olvidar prevenir el comportamiento por defecto (preventDefault) en los submits de los formularios de checkout y botones vacíos.
- Proactividad y resolución creativa ante problemas de diseño de interfaz de usuario.
- En caso de duda sobre la estructura de la base de datos de productos y pedidos, el agente debe consultar al usuario antes de asumir una arquitectura compleja.

Estructuras de archivos:
- carpeta (assets)
  - carpeta (css) ubicada dentro de assets
  - carpeta (fonts) ubicada dentro de assets
  - carpeta (img) ubicada dentro de assets
  - carpeta (js) ubicada dentro de assets
- index.html
- checkout.html
- AGENTS.md