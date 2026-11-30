# Auditoría integral de VETECHI

**Fecha:** 27 de noviembre de 2026  
**Modo:** Completa — auditoría del repositorio y revisión pasiva de referencias públicas  
**Alcance:** propuesta comercial, contenido, conversión, SEO, accesibilidad, móvil, rendimiento, privacidad, seguridad desde código, despliegue, analítica, viabilidad y autoridad.  
**Supuesto de negocio:** captar consultas veterinarias por WhatsApp para tutores de mascotas en Panamá.  
**Identidad revisada:** verde institucional y beige/dorado de VETECHI, según `tailwind.config.ts` y `utils/constants.ts`.

## Resumen ejecutivo

La propuesta principal —atención veterinaria presencial de horario extendido en David, con llamada telefónica para urgencias después del horario— es clara y está repetida en el hero, la sección de urgencias, contacto, metadatos y schema. El sitio tiene una estructura de landing completa, versiones en español e inglés, datos de contacto, horarios, mapa, equipo y CTAs directos.

**No recomiendo publicar sin corregir o aprobar primero estos puntos:**

1. Los números de “precisión” del equipamiento (90–99%) están fijados en código, sin método ni fuente clínica; además, las barras se representan llenas. Retirar los porcentajes hasta que la clínica documente qué miden y los apruebe.
2. El formulario muestra éxito como si el mensaje hubiera sido enviado y promete que la clínica responderá, aunque el código solo intenta abrir un borrador de WhatsApp después de una demora. El teléfono obligatorio ni siquiera se incluye en ese borrador. La persona tiene que pulsar enviar en WhatsApp y podría no advertirlo.
3. “4.8/5, 42 reseñas”, “más de 500 clientes satisfechos”, “estándares internacionales”, “seguridad quirúrgica total” y afirmaciones de resultados/servicios carecen de respaldo visible o de fuente directa. Hay fuentes públicas de terceros con recuentos y horarios distintos; no son prueba definitiva, pero hacen imprescindible confirmar el Perfil de Negocio de Google y la operación con el cliente.
4. La política de privacidad no describe el traspaso a WhatsApp, Analytics, conservación, base de tratamiento ni proveedor/contacto responsable. La revisión de cumplimiento legal local queda pendiente.
5. La página declara telemedicina y varios servicios/equipos, mientras el equipo, el alcance clínico, las credenciales, disponibilidad y resultados no están documentados en el propio sitio.

**Estado del despliegue:** no verificado. La apertura directa del URL público no estuvo disponible en esta auditoría. No envié datos al formulario ni hice pruebas contra servicios de producción. Los hallazgos técnicos se basan en el código local. El worktree ya estaba modificado antes de la auditoría (`app/globals.css`, `components/Hero.tsx`, `components/WhatsAppButton.tsx`) y contenía dos eliminaciones de informe; por ello, el reporte refleja el árbol de trabajo inspeccionado, no una versión limpia del commit `4b45285d`.

**Convenciones:** 🟢 no se observó un problema claro en el alcance; 🟡 mejorar o verificar; 🔴 atender antes de publicar. Los estados “Requiere aprobación del cliente” y “Requiere aprobación clínica” son validaciones editoriales/comerciales, no certificaciones del auditor.

## Hallazgos prioritarios

| Prioridad | Hallazgo confirmado | Evidencia | Acción y esfuerzo |
|---|---|---|---|
| P1 | El formulario puede comunicar un envío que no ocurrió. Se llama a `window.open()` 800 ms después del clic, se muestra “¡Mensaje Enviado!” y “pronto nos comunicaremos” aunque la persona aún debe enviar el mensaje en WhatsApp. El navegador puede bloquear la ventana retrasada. | `components/Contact.tsx:28-63, 170-193` | Abrir WhatsApp directamente en el gesto del usuario (sin temporizador), cambiar el estado a “Continúa en WhatsApp y pulsa Enviar” y ofrecer alternativa de llamada si la ventana falla. **Requiere aprobación del cliente.** Esfuerzo bajo. |
| P1 | El teléfono está marcado obligatorio, pero se omite del texto prellenado enviado a WhatsApp; la clínica no lo recibe por este flujo. El campo mascota, a la inversa, parece opcional en UI, pero la validación lo exige. | `components/Contact.tsx:14-23, 51-56, 228-257`; `utils/validation.ts:60-72` | Alinear los campos realmente necesarios, mensajes de error, etiquetas y texto prellenado. Confirmar el destino y datos mínimos con la clínica. Esfuerzo bajo. |
| P1 | Hay cifras de precisión en UI y lenguaje de seguridad/estándares sin evidencia. Los porcentajes se hardcodean como 90–99%; la barra visual queda al 100% por no usar `value` como ancho. Afirmar precisión o seguridad quirúrgica total es sensible en salud. | `components/Technology.tsx:22-27, 71-80`; `utils/constants.ts:126-130, 262-279` | Retirar porcentajes y absolutos o sustituirlos por información descriptiva sobre equipos/procedimientos comprobada por la clínica. Documentar fuente, alcance y fecha si se mantienen métricas. **Requiere aprobación clínica.** Esfuerzo bajo/medio. |
| P1 | La calificación/recuento de reseñas se inserta como dato actual en la página y en el schema JSON-LD. No hay enlace ni fecha de consulta; fuentes públicas de terceros muestran recuentos/valoraciones distintos. | `utils/constants.ts:41-49, 77-87`; `components/Testimonials.tsx:41-45`; `app/[locale]/layout.tsx` (schema `aggregateRating`, líneas 120–129) | Verificar manualmente contra el perfil oficial de Google, añadir enlace y fecha de actualización; hacer que UI y schema compartan el dato verificado. Si no se confirma, retirar calificación y `aggregateRating`. **Requiere aprobación del cliente.** Esfuerzo bajo. |
| P1 | “Más de 500 clientes satisfechos” no tiene fuente ni periodo. | `components/Contact.tsx:357-367` | Aportar sistema/fecha que sustente el número y evitar “satisfechos” como conclusión de una cifra de clientes; de lo contrario, quitarlo. **Requiere aprobación del cliente.** Esfuerzo bajo. |
| P1 | La política promete medidas técnicas y uso “exclusivo” de información, pero no identifica al responsable, plazos de conservación, proveedores, tratamiento del formulario, WhatsApp, Analytics o derechos/contacto específicos. El flujo sí prepara datos personales en un enlace externo. | `app/[locale]/privacy/page.tsx:15-55`; `components/Contact.tsx:51-63`; `app/[locale]/layout.tsx` (scripts de Analytics) | Revisar con asesoría local y la clínica: explicar el paso a WhatsApp, categorías de datos, finalidad, proveedores/transferencias, conservación y canal para derechos; añadir aviso junto al formulario y consentimiento solo si jurídicamente procede. **Requiere aprobación del cliente.** Esfuerzo medio. |
| P2 | Horarios públicos en conflicto: el repositorio y el README dicen domingo 10:00–15:00; una ficha indexada por un tercero atribuye 10:00–14:00, mientras otro directorio/ranking cita datos distintos. El propio testimonio oculto afirma urgencias 24/7, contrario a la comunicación vigente de llamada fuera del horario presencial. | `utils/constants.ts:27-39, 186-194`; `README.md`; [ficha de VETECHI en Veterinarias en Panamá](https://veterinariasenpanama.online/chiriqui-province/veterinarias-david/vetechi-clinica-veterinaria-chiriqui/); [ranking de Fresa Marketing (datos fechados 26 sep. 2026)](https://fresamarketing.com/ranking-negocios-david/) | Confirmar horario presencial y cobertura telefónica con responsables; actualizar fuentes y retirar/corregir el testimonio 24/7 si no refleja la operación actual. **Requiere aprobación del cliente.** Esfuerzo bajo. |
| P2 | La validación presenta errores en inglés aunque la página esté en español y no enfoca/anuncia el error; además, el botón tiene un `aria-label="WhatsApp"` genérico detectado por una auditoría Lighthouse guardada como discrepancia de nombre. | `utils/validation.ts:60-68`; `components/Contact.tsx:31-37, 200-210`; Lighthouse local `lighthouse-desktop-audit-now.json` (`label-content-name-mismatch`); verificar `components/Navbar.tsx` | Traducir errores, conectarlos a campos (`aria-describedby`/`aria-invalid`), enfocar el primer error o anunciar resumen, y dar nombre accesible contextual al enlace. **Requiere aprobación del cliente** para copy. Esfuerzo bajo. |
| P2 | El repo declara `output: 'export'`, pero README y documentos describen tanto Pages estático (`out`) como despliegue Next.js/Pages (`.next`), con procedimiento `preview` que no existe en `package.json`. | `next.config.js:6-8`; `README.md`; `README_fixed.md`; `package.json:scripts` | Confirmar plataforma y dominio con el cliente y dejar una sola guía reproducible que corresponda al export estático y al método real de Cloudflare Pages. Confirmar quién posee cuenta, dominio y renovaciones. Esfuerzo medio. |
| P2 | GA usa el identificador literal `G-VETECHI2026`; no se demostró que sea una propiedad activa. La CSP permite scripts inline, pero no `googletagmanager.com` ni conexiones de medición. El mapa embebido también depende de un iframe externo y la CSP no define `frame-src`, por lo que la política puede bloquearlo. La respuesta publicada no se pudo verificar. | `app/[locale]/layout.tsx` (script GA); `public/_headers` (`script-src`, `connect-src`, ausencia `frame-src`); `components/Contact.tsx:372+` | Confirmar si hay propiedad GA activa, consentimiento/configuración de privacidad y si el mapa carga en producción. Ajustar CSP con hosts mínimos y documentar medición; revisar cabeceras del despliegue desde un navegador. Esfuerzo medio. |

## Las 14 áreas

### 1. Propuesta de valor y estructura — 🟢

El hero identifica atención veterinaria extendida en David, Chiriquí; incluye WhatsApp, llamada de urgencia, horarios y ubicación. La secuencia ofrece servicios, casos, urgencias, testimonios, equipo, tecnología y contacto. La propuesta se entiende en pocos segundos. Afinar el H1 para nombrar de inmediato a VETECHI y precisar si acepta especies grandes/exóticas solo tras confirmación. Evidencia: `utils/constants.ts:62-75`; `components/Hero.tsx`.

### 2. Conversión — 🔴

Hay CTA principal, teléfono y botón flotante de WhatsApp. Los mensajes directos llevan texto codificado y `target="_blank"` usa `rel="noopener noreferrer"`. El flujo del formulario descrito en P1 necesita corrección antes de publicar: el texto de éxito no corresponde a una solicitud enviada, el teléfono no se transmite, el nombre de mascota no concuerda con la UI y la validación no explica sus errores. No se observa seguimiento/medición fiable de clics ni envío. El CTA de urgencias debe mantener inequívoco que fuera del horario se llama, no se espera una respuesta de WhatsApp.

### 3. Contenido, voz y marca — 🟡

La paleta verde/beige se mantiene coherente en Tailwind y constantes. El tono mezcla cercanía con superlativos promocionales (“nivel de atención superior”, “calidad premium”, “seguridad quirúrgica total”, “equipamiento de hospital”). Reemplazar absolutos por hechos observables y consistentes en ES/EN. `README_fixed.md` tiene contenido binario incrustado y presenta otra guía de marca/despliegue técnica; sanearlo y dejar la documentación del cliente internamente consistente.

### 4. Credibilidad y E-E-A-T — 🟡

El sitio publica nombres, imágenes, especialidades y años de trayectoria del equipo; también historias clínicas de casos. No se aportan credenciales, licencia profesional, biografías verificables, consentimiento de pacientes/tutores para fotos/casos ni casos con criterios/resultados clínicos documentados. Confirmar nombres, títulos, especialidades, experiencia, especialistas visitantes, casos e imagen/consentimiento. Las reseñas visibles son dos; una tercera reseña del código se oculta temporalmente. Verificar autenticidad, atribución y autorización. Dirección, teléfono, mapa y horarios aparecen en código, pero no se contrastaron con el cliente ni el despliegue. **Requiere aprobación del cliente.**

### 5. Afirmaciones, estadísticas e IA generativa — 🔴

| Afirmación/recurso | Dónde | Estado | Acción |
|---|---|---|---|
| “4.8/5 · 42 reseñas” y `aggregateRating` 4.8/42 | Hero/stats/testimonios/schema | **Contradictoria / sin fuente primaria actual**: terceros publican datos diferentes (por ejemplo, Fresa Marketing informa 4.6/55 al 26 sep. 2026; otra ficha indexada dice 4.8/48). Esos sitios no sustituyen la ficha oficial. | Verificar perfil de Google y fecha; enlazar fuente o quitar del sitio y JSON-LD. **Aprobación cliente.** |
| “Más de 500 clientes satisfechos” | Formulario | **Sin fuente** | Sustentar con datos fechados o eliminar. **Aprobación cliente.** |
| Indicadores de “precisión” 90, 92, 94, 95, 96, 97, 98, 99% | Hover en tarjetas de tecnología | **Riesgosa**: no indica equipo, prueba, muestra, especie, condición, responsable, fuente ni definición; además, el gráfico aparenta 100%. | Eliminar, salvo que exista evidencia técnica/clínica apropiada y texto con alcance exacto. **Aprobación clínica.** |
| “Estándares internacionales”, “resultados clínicos”, “diagnósticos precisos”, “alta resolución y precisión”, “seguridad quirúrgica total”, “diagnóstico sin dolor” | Tecnología y servicios | **Riesgosa / sin fuente**: promesas médicas/comerciales absolutas sin certificación, equipo o condiciones identificables. | Usar afirmaciones concretas verificables sobre servicio/equipo. **Aprobación clínica.** |
| “Resultados express en minutos”; “cuidados intensivos en ambiente seguro”; “telemedicina disponible”; “especialistas” y servicios quirúrgicos/cardiológicos | Tecnología, servicios y equipo | **Sin fuente pública en página** | Confirmar equipo, disponibilidad, alcance, cualificación y límites. Para telemedicina, delimitar si es orientación/triage o atención médica, y revisar el modelo clínico. AVMA distingue teleadvice, teletriage y telemedicine; telemedicina clínica requiere relación veterinario-cliente-paciente conforme a su guía, que es una referencia profesional, no verificación de requisitos panameños: [AVMA, Connected Care](https://avma.org/telehealth). **Aprobación clínica.** |
| Testimonio que afirma urgencias “24 horas 7 días a la semana” | `utils/constants.ts:186-194` | **Contradictoria** con los horarios y la instrucción actual de llamar fuera del horario presencial; registro oculto, pero mantenido en fuente. | Eliminar o validar y fechar; evitar resucitarlo por error. **Aprobación cliente.** |
| Fotos de equipo, instalaciones, animales y casos | `public/images/**` | **NO VERIFICADO** en cuanto a origen IA, autoría, licencia y consentimientos; el nombre del archivo no establece su procedencia. | Confirmar con cliente autoría/licencia y autorización de imagen; etiquetar ilustraciones sintéticas para que no parezcan instalaciones/equipo real. **Aprobación cliente.** |

### 6. SEO local — 🟢

Existe título/descripción por idioma, canonical, hreflang ES/EN, Open Graph, sitemap, robots y schema `VeterinaryCare`/`LocalBusiness`. La nota para corregir es el `aggregateRating` sin fuente y confirmar que la dirección/horario del schema coincide exactamente con el Perfil de Negocio. Enlace de apple-touch-icon apunta a `/images/logo/apple-touch-icon.png`, archivo que no aparece en el inventario; confirmar/quitar o crear el recurso. No se verificaron las URLs publicadas ni Search Console/Perfil de Negocio. Evidencia: `app/[locale]/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`.

### 7. Accesibilidad — 🟡

Los campos tienen etiquetas asociadas y controles táctiles comunes de al menos 48 px; controles del carrusel también son grandes. Lighthouse local guardado (23 mayo 2026) marcaba 96% en accesibilidad móvil/escritorio y contraste, orden de encabezados e imágenes con alt aprobaban en esa captura; no es certificación WCAG ni una medición de producción. Lighthouse de escritorio sí informó un `label-content-name-mismatch` para el enlace de WhatsApp. Validación en inglés, errores sin anuncio/enfoque, controles flip de equipo hechos con `div` y animaciones sin preferencia `prefers-reduced-motion` detectada en CSS son mejoras concretas. Probar teclado/lector de pantalla y reducir movimiento antes de declarar conformidad. Evidencia también en `components/Team.tsx` y `app/globals.css`.

### 8. Móvil — 🟡

La página usa columnas responsivas, imágenes WebP/AVIF optimizadas y objetivos táctiles de 48 px en controles revisados. Sin revisión visual actual en un dispositivo ni ejecución nueva, no se puede confirmar desbordamiento, tamaño legible, comportamiento del menú ni mapa. La auditoría Lighthouse móvil local del 23 mayo 2026 reportó LCP de 5.45 s, performance 0.77, CLS 0 y bloqueo total 114 ms en `localhost:3001`; la captura anterior reportaba LCP 10.3 s. Sirve como señal histórica de riesgo en la carga principal, no como dato de producción. Repetir Lighthouse en URL publicada y móvil real. La ventana de WhatsApp retrasada merece comprobación en Safari/iOS y Android tras corregirla.

### 9. Rendimiento — 🟡

Hay recursos AVIF/WebP, variantes de hero móvil/LCP y `content-visibility:auto`. Las cuatro capturas Lighthouse existentes son de mayo de 2026 y sobre localhost: escritorio actual 0.98/LCP 1.05 s; móvil actual 0.77/LCP 5.45 s. Datos no actuales ni de dominio real; INP de campo no está disponible. No se lanzó build ni se ejecutó código del proyecto durante esta auditoría. Repetir mediciones de producción y revisar LCP del hero, tamaño/descarga de mapa/iframe y costo de Framer Motion. No publicar puntuaciones como garantía.

### 10. Seguridad y privacidad — 🟡

El repo incluye `_headers` con `X-Frame-Options: DENY`, `nosniff`, Referrer-Policy, HSTS, CSP y Permissions-Policy; usa `noopener` y codifica el mensaje en URL. Debe comprobarse que Cloudflare sirve esas cabeceras y que no rompen mapa ni Analytics. CSP admite `'unsafe-inline'` en scripts, requiere ajuste con scripts actuales y no define `frame-src`. No se observan backend, almacenamiento propio ni campos de contraseña/API privada; el formulario construye una URL para WhatsApp. La privacidad está incompleta (P1); el enlace de WhatsApp puede poner el motivo y datos de mascota en el borrador de un tercero. Evitar síntomas detallados/expedientes en URL, informar al usuario y ofrecer llamada. No se hizo auditoría de dependencias ni prueba dinámica; no ejecutar código del repositorio por la política de sandbox de `security-audit`, que requiere entorno OS aislado que no está disponible. Validar dependencias/headers en pipeline seguro, sin datos reales.

### 11. Despliegue, dominio y mantenimiento — 🟡

El repo configura export estático de Next; el README indica `out` y Cloudflare Pages, el README alterno prescribe output `.next`/Next.js preset, y `package.json` no ofrece `preview`. La página pública sugerida por configuración usa `vetechi-landing.pages.dev`, pero el URL, dominio propio, cuenta de Cloudflare, permisos y renovación no se confirmaron. No hay procedimiento único para cambios de horario/precio/contenido. Definir titularidad de cuentas y dominio, despliegue validado y copia de seguridad del repo, y simplificar instrucciones para el cliente. **Aprobación del cliente.**

### 12. Analítica y mejora continua — 🔴

Hay un fragmento GA con identificador literal `G-VETECHI2026`, pero no evidencia de que sea el ID de medición real ni de hits, consentimiento o panel. La CSP actual probablemente impide cargar/enviar medición externa. El formulario no registra un envío y no hay eventos explícitos para clics de WhatsApp/llamada. Confirmar propiedad activa y consentimiento/configuración con responsable; probar evento de clic y finalización solo después de corregir estados, y revisar desde el panel. No definir tasa objetivo sin línea base.

### 13. Viabilidad comercial — 🟡

Esta landing promueve los servicios de la clínica, pero el repositorio no incluye precios, paquetes, condiciones, política de cancelación ni expectativa de respuesta; no se puede evaluar coherencia precio/alcance. CTA “agenda tu cita” convive con formulario que en realidad abre WhatsApp, sin explicar que no reserva automáticamente. Aclarar qué constituye una solicitud vs cita confirmada, tiempo de respuesta y disponibilidad por servicio/especie. No mostrar precios no es problema si el flujo explica el siguiente paso. **Aprobación del cliente.**

### 14. Portafolio y autoridad — 🟡

Hay nombres/fotos de equipo, casos y reseñas, pero el sitio no enlaza perfiles profesionales ni fuentes originales de reseñas y no aporta resultados medibles de marketing. Asegurar que los casos son reales y autorizados; incluir fecha/contexto sin prometer resultados típicos. Confirmar consentimiento y licencia de fotos. No se deben usar métricas de “clientes satisfechos” como autoridad sin respaldo. **Aprobación del cliente.**

## Aprobaciones necesarias antes de publicar

### Requiere aprobación clínica

- Porcentajes 90–99% y cada métrica de precisión; afirmaciones de estándares internacionales.
- Promesas de resultados, “seguridad quirúrgica total”, “diagnóstico sin dolor”, rapidez de pruebas, calidad de medicación y características de hospitalización.
- Lista de urgencias, servicios, especies, pruebas/equipamiento, telemedicina y alcance de orientación fuera de horario.
- Títulos/especialidades/experiencia del equipo y especialistas visitantes, disponibilidad y descripciones de casos clínicos.
- Revisión final en inglés para que conserve el mismo alcance y límites clínicos que el español.

### Requiere aprobación del cliente

- Horarios, atención de urgencias, dirección, teléfono, mapa y datos del negocio.
- Calificación/conteo de reseñas, “500 clientes”, testimonios y autorización de nombres/fotos.
- Privacidad, responsable y contacto, finalidad, terceros, conservación y datos que se enviarán a WhatsApp/Analytics.
- Dominio, titularidad de cuentas, hosting, procedimiento de cambios y mensajes de respuesta/reserva.

## Hoja de ruta recomendada

**Antes de publicar (P1):** quitar porcentajes sin soporte y rating/schema hasta verificarlos; corregir el estado de formulario para no afirmar envío, añadir o retirar el campo de teléfono de forma coherente, resolver validación de mascota, revisar privacidad con la clínica y aprobar las afirmaciones médicas.

**Antes de campaña (P2):** confirmar horarios en una fuente central y retirar el testimonio 24/7 si no aplica; alinear CSP con Analytics y el mapa; decidir un despliegue real y reemplazar documentación contradictoria; mejorar anuncios de error, foco/labels accesibles y respetar movimiento reducido; confirmar fotos/licencias.

**En el lanzamiento:** comprobar en el dominio real HTTPS, redirección, estado de WhatsApp en Android/iOS, llamada fuera de horario, mapa, cabeceras, formularios con datos sintéticos autorizados, consola sin errores, Lighthouse móvil/escritorio, sitemap/schema y eventos GA. Esta lista describe validación futura; no se ejecutó contra producción en esta auditoría.

## Límites y referencias

- El URL público `https://vetechi-landing.pages.dev/es/` no pudo abrirse con el navegador web disponible; por eso, no se declara verificado el estado publicado.
- Las auditorías Lighthouse guardadas son locales, fechadas en mayo de 2026; no son resultados actuales de producción.
- Fuentes públicas de terceros consultadas discrepan sobre rating/reseñas y horarios. Las páginas de terceros sirven como alerta para reconciliar, no como fuente autorizada del negocio. Para el rating, contrastar directamente el Perfil de Negocio de Google.
- Fuente profesional para delimitar telemedicina: [AVMA, Connected care: Telehealth in veterinary practice](https://avma.org/telehealth). No sustituye una revisión de requisitos aplicables en Panamá.
- Evidencia primaria de código: `utils/constants.ts`, `components/Contact.tsx`, `components/Technology.tsx`, `components/Testimonials.tsx`, `components/Team.tsx`, `app/[locale]/privacy/page.tsx`, `app/[locale]/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`, `public/_headers`, `next.config.js`, `package.json` y README del repositorio.
