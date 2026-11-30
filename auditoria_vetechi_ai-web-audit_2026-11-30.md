# Auditoría integral de VETECHI

**Fecha:** 30 de noviembre de 2026  
**Repositorio revisado:** `A3InfinitaAfinidad/vetechi-landing`  
**Referencia local:** commit `5784a8e` (`fix: complete local SEO and privacy details`)  
**Sitio objetivo:** [https://vetechi-landing.pages.dev/es/](https://vetechi-landing.pages.dev/es/)

## Alcance y límites

Supuestos declarados: el objetivo comercial es recibir consultas y coordinar atención por WhatsApp/llamada; el público principal son propietarios de mascotas y animales de granja en David, Chiriquí y la comunidad bilingüe.

Se realizó una revisión estática del código, revisión del estado publicado y contraste con el repositorio local. Se verificaron por HTTP las rutas española e inglesa, privacidad, sitemap, robots y cabeceras Cloudflare. Commit revisado: `5784a8e897236d3ba1334edcec9069fc4e58e9ba`.

No se ejecutó el proyecto ni se hicieron pruebas intrusivas. La revisión de seguridad se limitó al código y a la configuración del repositorio; no equivale a una prueba dinámica ni a una certificación legal. Cuando una afirmación depende de datos operativos, clínicos o legales del hospital, se indica que requiere confirmación de VETECHI.

También se revisó la web publicada en navegador integrado, con viewport móvil de 390 × 844 px, inspección visual e interacción con el menú y las fichas del equipo.

## Verificación pública 30 de noviembre de 2026

- **Confirmado:** `/es/`, `/en/` y las páginas de privacidad responden `200`; `/` redirige a `/es/`.
- **Confirmado:** `/robots.txt` permite rastreo y declara `/sitemap.xml`; `/sitemap.xml` devuelve las cuatro rutas públicas.
- **Confirmado:** HTTPS activo en producción y cabeceras aplicadas por Cloudflare: HSTS, CSP, `X-Content-Type-Options`, `X-Frame-Options`, Referrer Policy y Permissions Policy.
- **Confirmado:** el HTML publicado tiene un H1 único, título, canonical, Open Graph, hreflang español/inglés y JSON-LD.
- **Confirmado:** no hay un componente de formulario activo ni carga de Google Analytics/otra analítica en el código revisado.
- **Confirmado:** todos los enlaces externos encontrados usan `target="_blank"` con `rel="noopener noreferrer"`.
- **Confirmado en navegador móvil:** el hero muestra ubicación, propuesta, WhatsApp, llamada y horario; ambos CTA principales miden 349 × 52 px. El menú abre, sus enlaces navegan y se cierra al elegir una sección. No se observó desbordamiento horizontal (390 px de viewport; 381 px de ancho de documento).
- **Hallazgo confirmado en navegador:** al activar una tarjeta de profesional, el botón que tenía el foco se desmonta y el foco cae en `<body>`. Esto dificulta continuar la navegación por teclado/lector de pantalla. Se reproduce al abrir la ficha en `/es/#equipo`.
- **Hallazgo confirmado:** `/images/logo/apple-touch-icon.png` devuelve `404`; el enlace existe en `app/[locale]/layout.tsx:190`, pero el archivo no existe en `public/images/logo/`.
- **NO VERIFICADO:** contraste de color con medición, recorrido completo con teclado/lector de pantalla y métricas de rendimiento publicadas. Medir con Lighthouse/PageSpeed, WAVE y WebAIM. No se infiere que una prueba visual sustituya esas mediciones.

## Resumen

El código vigente refleja las reglas operativas recibidas: horarios presenciales, urgencias fuera de horario por llamada, farmacia sin precios fijos, pruebas rápidas permitidas, modalidades por servicio, hospitalización con supervisión y equipo médico bilingüe. También mantiene los canonical/hreflang, sitemap, robots y el grafo JSON-LD actualizado.

Los principales pendientes son confirmar la identidad legal del responsable de datos y los criterios concretos de conservación, mover los horarios al nodo `LocalBusiness` del JSON-LD, hacer explícito el estado accesible de las fichas interactivas del equipo y crear la imagen Apple. No se encontró una vulnerabilidad crítica confirmada durante la revisión estática ni una autorización activa de reseñas o analítica.

## Semáforo de las 14 áreas

| Área | Estado | Evaluación |
|---|---|---|
| 1. Propuesta de valor y estructura | 🟢 | El hero identifica el hospital, David y la atención hasta las 10:00 p.m.; presenta urgencias fuera de horario por llamada. |
| 2. Conversión | 🟢 | Hay CTAs para WhatsApp, llamada y servicios. Se explican orden de llegada, citas, jornadas especiales y coordinación previa. |
| 3. Contenido, voz y marca | 🟢 | La información está disponible en español e inglés y coincide en lo esencial con las reglas operativas recibidas. |
| 4. Credibilidad y E-E-A-T | 🟡 | Se muestran nombres y perfiles del equipo. Las reseñas no aparecen en la ruta activa; credenciales y operación clínica necesitan confirmación del hospital. |
| 5. Afirmaciones e IA generativa | 🟡 | Las cifras antiguas de reseñas, clientes y precisión no aparecen en la ruta activa. El origen, licencia y autorización de las fotografías no se pueden validar solo con el código. |
| 6. SEO local y GEO | 🟡 | Hay metadatos por idioma, canonical, hreflang, sitemap, robots y JSON-LD. Falta mejorar la ubicación de los horarios dentro del grafo y validar el HTML publicado. |
| 7. Accesibilidad | 🟡 | Se comprobaron botones táctiles y navegación del menú; al abrir una ficha del equipo el foco se pierde. Contraste y compatibilidad real con lector de pantalla requieren medición manual. |
| 8. Móvil | 🟢 | Revisión visual a 390 × 844 px: textos y CTA se adaptan, botones principales superan 44 px de alto, menú funciona y no se observó scroll horizontal. |
| 9. Rendimiento | 🟡 | Imágenes AVIF y carga diferida en contenido inferior. El único Lighthouse disponible es local y antiguo; LCP/CLS/INP de producción siguen sin medición. |
| 10. Seguridad y privacidad | 🟡 | El repositorio configura `_headers`, enlaces externos seguros y no muestra backend ni formulario de datos. Las cabeceras se confirmaron en una respuesta pública de Cloudflare; la política necesita datos legales confirmados. |
| 11. Despliegue y mantenimiento | 🟡 | Next está configurado para exportación estática y el despliegue publicado responde desde Cloudflare Pages. No se pudieron confirmar titularidad de cuentas, dominio propio ni proceso de renovación. |
| 12. Analítica | 🟡 | No hay analítica ni eventos de conversión activos, en coherencia con la política actual. No existe evidencia de clics o solicitudes para medir CRO. |
| 13. Viabilidad comercial | 🟢 | La página no promete reservas automáticas ni fija precios; distingue entre consulta general, citas y coordinación. |
| 14. Portafolio y autoridad | 🟡 | Se presenta el equipo, pero no hay reseñas ni casos clínicos en la ruta activa. Fotos y credenciales requieren validación del cliente. |

## Hallazgos y acciones

### [MEDIO] Confirmar identidad legal y retención en la política de privacidad

En `app/[locale]/privacy/page.tsx:52-58` la política identifica al responsable mediante el nombre público del hospital y describe la conservación de forma general, sin un periodo concreto. El código no permite confirmar si el nombre público corresponde a la persona o entidad que decide el tratamiento.

**Acción:** confirmar con VETECHI la identidad y el canal legal de contacto, el propósito y los criterios/plazos de conservación antes de presentar la política como completa. Consultar asesoría local para la redacción final. La ANTAI describe los derechos ARCO y obligaciones generales bajo la Ley 81; esta auditoría no certifica cumplimiento legal. [ANTAI: preguntas frecuentes de protección de datos](https://antai.gob.pa/preguntas-frecuentes-de-proteccion-de-datos-personales/) · [Ley 81 de 2019](https://antai.gob.pa/wp-content/uploads/2019/09/Ley-81-de-2019-Proteccion-de-Datos-Personales.pdf).

### [MEDIO] Poner los horarios en el nodo `LocalBusiness`

En `app/[locale]/layout.tsx:126-173`, el negocio usa `VeterinaryCare` y `LocalBusiness`, pero `openingHoursSpecification` se encuentra dentro del nodo `Place`.

**Acción:** agregar los horarios estructurados al nodo del negocio y validar el grafo con una herramienta de datos estructurados. Google documenta los horarios como propiedad de `LocalBusiness`. [Google Search Central: datos estructurados de empresa local](https://developers.google.com/search/docs/appearance/structured-data/local-business).

### [MEDIO] Exponer el estado de las fichas del equipo a tecnologías de asistencia

En `components/Team.tsx:107-113` el botón abre la ficha y luego se reemplaza por el control “volver a la foto” (`components/Team.tsx:176-181`). En navegador, tras abrirlo, `document.activeElement` quedó en `<body>` porque el botón enfocado se desmontó. El estado abierto/cerrado tampoco está expuesto con `aria-expanded`.

**Acción:** mantener un control estable o mover explícitamente el foco a la ficha/control de cierre; comunicar el estado abierto/cerrado y verificar con teclado y lector de pantalla.

### [BAJO] Corregir la referencia del icono Apple

`app/[locale]/layout.tsx:190` solicita `/images/logo/apple-touch-icon.png`, pero el archivo no existe en `public/images/logo/`.

**Acción:** crear el archivo o retirar el enlace.

**Evidencia:** `curl -I https://vetechi-landing.pages.dev/images/logo/apple-touch-icon.png` devuelve `404 Not Found`.

### [NO VERIFICADO] Rendimiento móvil publicado

El archivo `lighthouse-mobile-audit-now.json` corresponde a `localhost:3001` y tiene fecha `2026-05-23`. Reporta performance 0.77, LCP 5.5 s, CLS 0 y TBT 110 ms. Es una señal histórica local, no una medición de producción ni del código actual.

**Acción:** medir la URL pública con PageSpeed Insights/Lighthouse y un dispositivo móvil antes de fijar objetivos o publicar puntuaciones.

### [NO VERIFICADO] Enlaces y pin de ubicación

`components/Contact.tsx:88-98` contiene enlaces a Google Maps y Waze, pero no se confirmó visualmente que ambos abran la ubicación correcta.

**Acción:** comprobar cabeceras desde una respuesta pública y validar el pin de ubicación y los enlaces desde móvil. No se hizo una solicitud automatizada a los servicios externos.

### [BAJO / mejora opcional] Medición de conversiones

No hay eventos para clics en llamada o WhatsApp. Esto coincide con la política que indica que el sitio no carga analítica.

**Acción:** si VETECHI desea medición, decidir primero herramienta, consentimiento y actualización de privacidad; después medir eventos sin incluir datos clínicos personales.

## Verificación de afirmaciones y recursos

| Afirmación o recurso | Estado observado |
|---|---|
| Horarios y urgencias por llamada | Consistentes entre `utils/constants.ts:22-35`, hero y contacto. La operación real no se verificó externamente. |
| Perfiles y especialidades del equipo | Incluidos en `utils/constants.ts:132-187`; necesitan aprobación clínica final antes de presentarse como credenciales verificadas. |
| Supervisión de hospitalización, incluidos pacientes con parvovirus | Aparece en `messages/es.json:55-58` y `messages/en.json:55-58`; confirmar que describe la cobertura operativa real. |
| Farmacia, pruebas rápidas y modalidades | Incluidas en ambas traducciones; la farmacia no publica precios fijos. |
| «4.8 / 42», «más de 500 clientes», porcentajes de precisión y urgencias «24/7» | No se encontraron en la ruta activa ni como `aggregateRating` del JSON-LD vigente. Los componentes de testimonios y casos existen en el repositorio, pero no están importados en la página principal. |
| Fotografías de equipo, pacientes y casos | **NO VERIFICADO:** archivos locales no acreditan autoría, licencia, consentimiento ni origen humano o IA. Confirmar con VETECHI. |
| "7 años", "7+ años", "9+ años" y credenciales académicas del equipo | **Riesgosa / sin fuente pública independiente.** Requieren aprobación escrita de VETECHI y verificación de certificados o perfiles profesionales antes de publicar. |

## Checklist de seguimiento

- [ ] Confirmar identidad legal y contacto del responsable de privacidad; definir los criterios/plazos de conservación.
- [ ] Mover o duplicar `openingHoursSpecification` al nodo `LocalBusiness` y validar el JSON-LD.
- [ ] Mejorar estado accesible y manejo de foco de las tarjetas del equipo.
- [ ] Crear el Apple touch icon o retirar su referencia.
- [x] Probar visualmente la página publicada en español en móvil y el menú responsive; validar que navega y cierra al seleccionar una sección.
- [ ] Probar la versión inglesa en móvil y confirmar que Maps/Waze abren la ubicación correcta.
- [ ] Verificar cabeceras HTTP, sitemap, robots y canonical en Cloudflare.
- [ ] Medir Lighthouse/PageSpeed sobre la URL pública y confirmar titularidad de hosting y dominio.
- [ ] Confirmar con el cliente autoría, derechos y permisos de las imágenes y credenciales médicas.

## Nota sobre archivos locales previos

El árbol de trabajo ya tenía un informe anterior eliminado y otro archivo de auditoría sin seguimiento. El informe sin seguimiento contiene afirmaciones que no coinciden con el código vigente (por ejemplo, formulario y Google Analytics), por lo que no se usó como evidencia de la ruta publicada actual.

