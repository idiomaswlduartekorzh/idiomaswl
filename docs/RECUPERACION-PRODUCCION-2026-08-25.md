# Registro de recuperación de producción

Estado: **snapshot histórico del 25 de agosto; no es autoridad operativa vigente**.

Para el inventario versionado actual usa
[`MAPA-CONOCIMIENTO-MAIN.md`](MAPA-CONOCIMIENTO-MAIN.md); para ramas y producción usa
[`PLAN-COMUNICACION-RAMAS-Y-PRODUCCION.md`](PLAN-COMUNICACION-RAMAS-Y-PRODUCCION.md). Las menciones
de cuota, ramas pendientes y despliegues de este archivo describen el momento del corte y no deben
usarse para decidir un despliegue nuevo sin volver a verificar GitHub y Vercel.

Fecha de corte: 25 de agosto de 2026, 13:47 COT.

Producción verificada:

- repositorio: `idiomaswlduartekorzh/idiomaswl`;
- rama: `main`;
- SHA verificado para SAT Set 5: `17fc7487afd037d323eeaf2ebc1085d05354cc7c`;
- Vercel: `READY`;
- deployment: `dpl_4NkTRTkBUYY3xgbtuhzmfh46ZjAm` ·
  `https://idiomaswl-60ige2wvn-idiomaswlduartekorzhs-projects.vercel.app`;
- fuente del despliegue: GitHub, rama `main`;
- dominios: `idiomaswl.com`, `www.idiomaswl.com`, `idiomaswl.vercel.app`.

Plan estable: [`PLAN-COMUNICACION-RAMAS-Y-PRODUCCION.md`](PLAN-COMUNICACION-RAMAS-Y-PRODUCCION.md).

## 1. Leyenda de decisión

| Decisión | Uso |
|---|---|
| `CONFIRMAR_PRODUCCION` | El trabajo ya está en `main`; corregir documentación o verificar ruta. |
| `INTEGRAR` | Trabajo actual que debe pasar por validación e integración. |
| `TERMINAR` | Trabajo activo todavía incompleto. |
| `REIMPLEMENTAR` | Rama demasiado antigua; rescatar intención/parche sobre `origin/main`. |
| `DECIDIR` | Requiere decisión de producto, seguridad o migración. |
| `SUSTITUIR_ARCHIVAR` | El contenido ya fue reemplazado o solo conserva historia. |
| `RESPALDAR_SEPARAR` | Árbol o rama con trabajo mezclado que no se puede integrar en bloque. |

## 2. Confirmado en producción

| Trabajo | Evidencia | Estado/acción |
|---|---|---|
| Habla acompañada Inglés A2 | Ruta de producción `200` y archivos alcanzables desde `origin/main`. | `DESPLEGADO` |
| Habla acompañada Coreano A2 | Ruta de producción `200`. | `DESPLEGADO` |
| Habla acompañada Francés A2 | Ruta de producción `200`. | `DESPLEGADO` |
| Habla acompañada Italiano A2 | Ruta de producción `200`. | `DESPLEGADO` |
| Habla acompañada Portugués A2 | Ruta de producción `200`; incluido antes de `a036f93c`. | `DESPLEGADO` |
| Habla acompañada Alemán A2 | Integrada en `origin/main` como `e41f1022`; el despliegue de producción está construyéndose. | `INTEGRADO`; falta smoke para pasar a `DESPLEGADO`. |
| Archivo de resultados del Home | Los commits `17dd9ebc`, `fbb9af2d`, `5976dc4e`, `58a2c7e1`, `60ead605`, `87db200b`, `9202c030`, `e225559f` y `1cea3ab2` son ancestros de `origin/main`. | `CONFIRMAR_PRODUCCION`: corregir documento obsoleto |
| Clase Claude independiente | `src/app/clase-claude/route.ts` y sus contenidos existen en `origin/main`. | `DESPLEGADO`; no restaurar la rama antigua completa |
| Sistema PDF actual | Componentes y `src/lib/pdf/` existen en `origin/main`. | `DESPLEGADO`; no sustituir con copias antiguas del árbol sucio |
| Landings y blog de japonés/ruso | Los archivos locales marcados como modificados coinciden byte a byte con `origin/main` en la auditoría. | `DESPLEGADO` |
| SAT Sets 1–5 | Rama `codex/sat-scale-to-20-20260824` integrada por fast-forward en `main` con SHA `17fc7487`. Deployment `dpl_4NkTRTkBUYY3xgbtuhzmfh46ZjAm`, fuente GitHub `main`, `READY`. Smoke oficial 14/14; hub, Sets 1–5 y login HTTP 200; `/dashboard` redirige 307 a login. | `DESPLEGADO`; conservar cinco sets y pausar la expansión hasta retomar el proyecto. |

## 3. Candidatos de recuperación e integración

| Prioridad | Trabajo | Rama/SHA de corte | Diferencia contra `origin/main` | Estado propuesto | Acción |
|---:|---|---|---:|---|---|
| P0 | Plan, registro y baseline de producción | `codex/branch-recovery-plan-20260825` | Rama nueva desde `a036f93c` | `LISTO_PARA_INTEGRAR` | Guardianes, TypeScript, build y smoke aprobados; integrar primero. |
| P0 | Guardrails SEO y landings | `codex/seo-guardrails-phase0-20260824` · `58655b44` | 1 parche único; 61 commits detrás | `EN_VALIDACION` | Rebase/reimplementar sobre `main`; conservar el `prebuild` actual. |
| P1 | Ideas avanzadas | `codex/practica-avanzada` · `953e20fa` | 4 parches únicos; 0 detrás | `EN_VALIDACION` | Validar contenido, UI, catálogo y build; publicar solo con aprobación. |
| P1 | Canonicals de 46 páginas de Práctica | `claude/gifted-edison-ef8a3c` · `3a3ca985` | 1 parche único; 420 detrás | `REIMPLEMENTAR` | Comparar canonicals actuales y portar únicamente los que aún fallan. |
| P1 | Puente de Práctica a clases | `seo/redirecciones-404` · `b8fef208` | 1 parche único; 433 detrás | `REIMPLEMENTAR` | Rehacer la tarjeta comercial sobre los hubs actuales y probar rutas. |
| P2 | Rendimiento LCP del hero | `fix/hero-lcp-perf` · `62299c51` | 1 parche único; 634 detrás | `REIMPLEMENTAR` | Medir el hero actual; aplicar solo si el problema persiste. |
| P2 | Calidad de gramática/performance histórica | `feature/icfes-mock-21-23` · `47a19b16` | 3 parches únicos; 646 detrás | `REIMPLEMENTAR` | La rama ya no representa ICFES 21–23; auditar los tres parches por intención. |
| P2 | Correcciones locales de Inglés A2 | árbol principal sin commit | 2 microcopias de apertura de tarjeta y cambios asociados | `RESPALDAR_SEPARAR` | Reimplementar sobre `main` y correr guardianes de Habla. |
| P3 | Ajustes locales de blog/lectura | árbol principal sin commit | Blog difiere; Lectura añade un emoji al H1 | `DECIDIR` | Comparación editorial; no integrar el árbol completo. |

## 4. Trabajos activos que todavía no deben desplegarse

### Atribución WhatsApp — 4 de septiembre de 2026

- Rama: `codex/whatsapp-attribution-admin`; base `09d82c99` de `origin/main`.
- Estado: `LISTO_PARA_INTEGRAR`. Responsable: Codex, tarea de tags y panel de José.
- Alcance: captura de origen en enlaces públicos de WhatsApp, referencias de contacto,
  confirmación manual o por webhook y vista privada `/dashboard/admin/contactos`.
- Compartidos reservados: `src/app/layout.tsx`, `WhatsAppFloat.tsx`, cabecera de
  `JoseDashboard.tsx`, webhook WhatsApp, `config/production-baseline.json` y una migración aditiva de Supabase.
- Dependencias: no modificar ni activar la IA nativa de WhatsApp; no tocar precios/pagos.
- Producción: migración exacta aplicada y auditada en `ivqeokuxgxemhydvopdd`; flag
  de Vercel configurado para el siguiente build. Pendiente integrar en `main`,
  esperar el deployment y ejecutar smoke.
- Decisión de integración: `MERGE`; rama actualizada desde `origin/main` y validada.
- Validado: 17 pruebas de contrato/API/SQL/chatbot, TypeScript global y acotado,
  ESLint, guardianes completos, build de 2.515 páginas y QA local de éxito, permisos,
  móvil/escritorio y caída/recuperación de DB.
- Pendiente real: merge, deployment y smoke productivo. Detalle:
  [`whatsapp-attribution.md`](whatsapp-attribution.md).

| Trabajo | Rama/SHA de corte | Estado observado | Condición para publicar |
|---|---|---|---|
| Habla acompañada Ruso A2 | `main` · `58152f88`; artefacto `dpl_41Vp3YvdCacAqMXmPvuWm8cZrDPp` | `INTEGRADO`; 20 escenarios y artefacto Vercel `READY`. La promoción chocó con la cuota diaria y los tres alias se devolvieron al deployment público anterior. | Promover el artefacto exacto o un deployment posterior de `main`; exigir 64 rutas rusas, dos inválidas y regresiones públicas antes de marcar `DESPLEGADO`. |
| Habla acompañada Japonés A2 | `codex/habla-japones-a2` · `d071d658`; base `77476a11` | `LISTO_PARA_INTEGRAR`; 20 escenarios, 40 fichas, caja propia, 100 simulaciones, rutas, guardianes, TypeScript y build Webpack de 2.499 páginas aprobados. El guardián cuenta 10/24 conjuntos y 200/480 escenarios. | Fast-forward de `main`, deployment Vercel `READY` desde ese SHA y QA de las 64 rutas japonesas, dos inválidas y regresiones antes de marcar `DESPLEGADO`. |
| Piloto registro/pagos TOEFL | `codex/toefl-pilot-registration` · `5def8b7b` | 1 parche único; 206 detrás; incluye migración y comercio. | Decisión de producto, revisión de seguridad/RLS, migración, pruebas de pago y reimplementación actualizada. |
| Parche SAT adaptativo | `feat/sat-modulo-2`; parche `afd24f7d` | Rama 220 detrás; solo un parche no equivalente. | Comprobar si el motor actual ya resuelve la intención y reimplementar si hace falta. |

## 5. Rama principal antigua y árbol sin commit

Rama: `feat/red-agentes-sat-ingles` · `2fb610c6`.

Estado de corte:

- 349 commits detrás de `origin/main`;
- 45 commits locales por delante de su remoto;
- los 45 commits únicos son principalmente auditorías, simulaciones y documentación de Habla;
- contiene archivos modificados, eliminados y sin seguimiento de varios subsistemas;
- no es una candidata de merge.

Clasificación del árbol:

| Grupo | Ejemplos | Decisión |
|---|---|---|
| Idéntico a `main` | landings japonés/ruso, Home, motores PDF nuevos, varios componentes de Habla | No rescatar; ya existe en producción. |
| Corrección potencial | dos instrucciones de tarjetas Inglés A2, algunos cambios editoriales | Extraer y validar individualmente. |
| Regresión segura de evitar | Precios sin checkout Wompi, tipos de Habla limitados a Inglés, registro de Habla anterior, PDF anterior | No integrar. |
| Artefactos | capturas, informes, JSON de auditoría, PDFs generados | Archivar fuera de ramas de publicación. |

Acción inmediata: `RESPALDAR_SEPARAR`. No ejecutar limpieza, reset o cambio de rama hasta conservar commits, diff y archivos sin seguimiento.

## 6. Ramas históricas o sustituidas

| Rama | Señal | Decisión inicial |
|---|---|---|
| `codex/home-story-v1` | 11 parches únicos y 624 commits detrás; alternativa histórica del Home. | `DECIDIR` por intención; no mezclar. El archivo de resultados posterior sí está en producción. |
| `codex/ielts-english-comparisons` | 50 parches no equivalentes y 693 detrás. | Auditar contra el IELTS actual; previsión `SUSTITUIR_ARCHIVAR`. |
| `codex/ielts-comparaciones-fixes` | 49 parches y 693 detrás. | Auditar por contenido, nunca merge. |
| `codex/publish-ielts-radar-listening` | 47 parches y 693 detrás. | IELTS/Radar posteriores ya están protegidos; auditar y archivar. |
| `codex/clase-claude-prod` | La clase ya está en `main`; quedan 11 parches antiguos de gramática con contenido posterior en producción. | `SUSTITUIR_ARCHIVAR` después de confirmar cobertura. |
| `archive/pre-main-cleanup-2026-08-13-reading-audits` | Rama de archivo. | Conservar, no integrar. |
| `chore/limpieza-docs` y `wip/limpieza-2026-08-02` | Limpieza/respaldos anteriores, 570–646 detrás. | Auditar documentación útil y archivar. |

## 7. Stashes y worktrees

Stashes encontrados:

- 13 de agosto: trabajo IELTS sin commit de otra sesión;
- 30 de julio: sección de resultados revertida a petición;
- 18 de julio: residuos de otro worktree.

No se aplican directamente. Cada stash se inspecciona con diff y se clasifica como `SUSTITUIDO`, `REIMPLEMENTAR` o `ARCHIVAR`.

Worktrees temporales activos al corte incluyen Habla Italiano/Portugués/Alemán, auditoría IELTS, Ideas avanzadas y SEO. Cada uno debe comprobar rama remota antes de retirarse.

## 8. Cola de ejecución

| Orden | Unidad | Resultado esperado |
|---:|---|---|
| 1 | Respaldo de rama/árbol principal | Cero trabajo recuperable depende de un único portátil o directorio. |
| 2 | Plan, registro y corrección de estados obsoletos | Una fuente de verdad compartida. |
| 3 | Baseline + CI + Vercel/GitHub | Desapariciones bloqueadas antes de recuperar contenido. |
| 4 | Guardrails SEO | Protección transversal actualizada. |
| 5 | Ideas avanzadas | Decisión y, si pasa puertas, despliegue independiente. |
| 6 | Habla Alemán A2 | Terminar; después integrar como colección completa. |
| 7 | Parches SEO/comerciales/performance antiguos | Reimplementación mínima, uno por PR. |
| 8 | SAT/TOEFL con dependencias | Decisión técnica y de producto antes de publicar. |
| 9 | Árbol local mezclado | Rescatar correcciones válidas y archivar el resto. |
| 10 | Ramas históricas/stashes | Cierre explícito sin pérdidas. |

## 9. Cierre de cada fila

Una fila solo pasa a `DESPLEGADO` cuando contiene:

- SHA de la rama validada;
- SHA de integración en `main`;
- checks ejecutados;
- ID/URL del deployment Vercel;
- rutas probadas y código HTTP;
- decisión sobre la rama de origen;
- documento de subsistema actualizado.

Hasta entonces, el trabajo sigue pendiente aunque exista un commit o una preview.

### Actualización TOEFL — 4 de septiembre de 2026

| Trabajo | Rama / snapshot reconciliado | Base origin/main | Estado | Responsable / alcance | Entrega y pendiente |
| --- | --- | --- | --- | --- | --- |
| TOEFL sectional: orden de opciones Set 1 aprobado | `codex/toefl-sectional-seo-harness-20260831` / `125bbe154e738f25a59b022f0e04598b0cbaf70f` evidencia; `f8395a0af9f17833fadaccf13832fb38ecc1bd21` implementación | `96e817fcee534d70ef3039d8d2e68aa5b9a735d9` | `EN_VALIDACION` | Codex; presentación y persistencia en runners seccional/completo. Compartidos: `package.json`, `Toefl2026PracticeClient.tsx`, registro central. | TypeScript, 31 pruebas unitarias, guardianes y 20 rutas/correctores locales pasan. Navegador verifica orden nuevo en ambos runners, recargas y conservación del intento seccional previo. Build y revisión humana HR-06 pendientes. Sin migraciones ni despliegue. Integración aplazada; SHA main/deployment/smoke: no aplican. Ver [entrega técnica](toefl-listening-set1-order-implementation-20260904.md), [QA posterior](toefl-listening-set1-order-browser-qa-20260904.md) y [paquete final HR-06](toefl-sectional-hr06-final-review-packet-20260904.md). |

## 10. Bitácora de ejecución

### 25 de agosto de 2026

- Los 45 commits locales de `feat/red-agentes-sat-ingles` quedaron respaldados en
  `archive/recovery-feat-red-agentes-sat-ingles-20260825` con punta `2fb610c6a447`.
- Se implementó una línea base que protege 144 rutas base de Práctica y los 480 MP3 de
  Escucha, además de archivos críticos, marcadores y guardianes de `prebuild`.
- Se añadió comparación monotónica contra la rama base: un PR no puede bajar mínimos ni
  retirar protecciones para pasar CI.
- `check:production-baseline`, `check:practica-catalog`, `check:habla-acompanada` y TypeScript
  pasaron.
- El `prebuild` completo pasó. El build Webpack de Next 16.2.6 terminó con 2.306 páginas
  estáticas usando `NODE_OPTIONS=--max-old-space-size=4096`; CI conserva ese límite.
- El smoke público pasó en 10/10 rutas críticas con HTTP 200.
- Mientras se validaba la protección, Alemán A2 avanzó de 16 a 20 escenarios y se integró
  concurrentemente en `origin/main` (`e41f1022`). La rama de protección se rebasó sobre ese
  commit antes de continuar; ahora exige 417 páginas de Práctica y añade su ruta al smoke.
- SAT Set 5 quedó `LISTO_PARA_INTEGRAR` en `5e6c05f9`, rebasado sobre `6d2620f5`.
  Los cinco sets suman 15 módulos y 405 preguntas autoradas. Pasaron las doce puertas,
  fábrica 10/10, originalidad local, los 28 resultados adaptativos, TypeScript, prebuild,
  build y QA de navegador de ambas ramas con POST interceptados y móvil 390 × 844.
- SAT Set 5 se integró por fast-forward en `main` como `17fc7487` y quedó `DESPLEGADO` en
  `dpl_4NkTRTkBUYY3xgbtuhzmfh46ZjAm`. Vercel confirmó fuente GitHub `main` y estado
  `READY`; los tres dominios apuntaron al mismo deployment. El smoke oficial pasó 14/14,
  Sets 1–5 devolvieron HTTP 200, el hub mostró cinco simulacros y Set 5 publicó 54
  preguntas y 64 minutos. La expansión se pausa en cinco por decisión de producto.
- Ruso A2 quedó integrado en `main` como `58152f88` y su deployment exacto
  `dpl_41Vp3YvdCacAqMXmPvuWm8cZrDPp` terminó `READY`. La promoción agotó la cuota diaria;
  se revirtieron los tres alias al deployment público anterior para no dejar Vercel SSO.
- Japonés A2 llegó a 20 escenarios y 100 simulaciones en `codex/habla-japones-a2`.
  Rebasado sobre `77476a11`, pasó release guard, guardián profundo (10/24, 200/480),
  catálogo, TypeScript y build Webpack de 2.499 páginas; queda listo para fast-forward.

### Continuidad TOEFL Mac mini — Set 8, 2026-09-04

Estado EN_CURSO. Rama exclusiva `codex/toefl-curation-mac-mini-20260904`, continuación de `1f7a3c39a9f2a0dd5ae8bbfba6bfed6f6336e3a7`; base main `5af12736a991f3dc1ecbc5f691faf166f02299f9`. Ambas referencias confirmadas en GitHub en este turno. Responsable: Codex. Alcance: candidato documental Set 8, tracker y evidencia; compartido reservado: este registro. Sin cambios de runtime. Candidato de 34 ítems pasa cuatro métricas de longitud; hash y resultados en `toefl-listening-set8-screen-20260904.json`. Revisión de transcripciones legacy de conversación/anuncio/charla y scripts de las 19 adiciones; no se escucharon audios ni se certificó revisión académica. Las primeras cinco respuestas legacy requieren contraste auditivo humano. Próximo paso: Set 9, después 10–20. HR-06, revisión académica, build e integración siguen pendientes; sin migraciones, nuevas variables, push, deployment o smoke de producción.

### Continuidad TOEFL Mac mini — Set 9, 2026-09-04

Estado EN_CURSO. En la misma rama exclusiva, se preparó un candidato documental de 34 ítems para Set 9, sin cambios de runtime. La pantalla automática pasó sus auto-pruebas y las cuatro métricas: peor resultado 42,65 % en caracteres más cortos, bajo el límite de 45 %. Hash `2f7a0b89c9bf314e3655aa581cfe58048f259a4a9088bf5fa15ae8bdccb23d58`; evidencia en `toefl-listening-set9-screen-20260904.json`. Se contrastaron las transcripciones legacy y los guiones de las 19 adiciones; los cinco intercambios legacy iniciales siguen pendientes de contraste auditivo humano. El candidato conserva IDs, claves, orden, prompts y audio y no se importó. Próximo paso: Set 10. Revisión académica, HR-06, build e integración siguen pendientes; sin push, deployment, migraciones, generación de audio ni servicios pagados.

### Continuidad TOEFL Mac mini — Set 10, 2026-09-04

Estado EN_CURSO. Se preparó un candidato documental de 34 ítems para Set 10, sin cambios de runtime. La pantalla automática pasó sus auto-pruebas y las cuatro métricas; el peor resultado es 35,29 % en caracteres más cortos, bajo el límite de 45 %. Hash `1d912db1ad03564a0967d848ca730cd9c3fd607b8a5034f2c8178154499e99b8`; evidencia en `toefl-listening-set10-screen-20260904.json`. Se contrastaron las transcripciones legacy y los guiones de las 19 adiciones; los cinco intercambios legacy iniciales siguen pendientes de contraste auditivo humano. El candidato conserva IDs, claves, orden, prompts y audio y no se importó. Próximo paso: Set 11. Revisión académica, HR-06, build e integración siguen pendientes; sin push, deployment, migraciones, generación de audio ni servicios pagados.

### Continuidad TOEFL Mac mini — Set 11, 2026-09-04

Estado EN_CURSO. Se preparó un candidato documental de 34 ítems para Set 11, sin cambios de runtime. La pantalla automática pasó sus auto-pruebas y las cuatro métricas; el peor resultado es 30,88 % en caracteres más cortos, bajo el límite de 45 %. Hash `61fd8f9556f1727788b40d839b9accb1c037fb20460a29f028c5fd521ee6d971`; evidencia en `toefl-listening-set11-screen-20260904.json`. Se contrastaron las transcripciones legacy y los guiones de las 19 adiciones; los cinco intercambios legacy iniciales siguen pendientes de contraste auditivo humano. El candidato conserva IDs, claves, orden, prompts y audio y no se importó. Próximo paso: Set 12. Revisión académica, HR-06, build e integración siguen pendientes; sin push, deployment, migraciones, generación de audio ni servicios pagados.

### Continuidad TOEFL Mac mini — Set 12, 2026-09-04

Estado EN_CURSO. Se preparó un candidato documental de 34 ítems para Set 12, sin cambios de runtime. La primera proyección conservó sesgo hacia respuestas cortas y se corrigió sin rebajar controles. La pantalla final pasó sus auto-pruebas y las cuatro métricas; el peor resultado es 40,69 % en caracteres más cortos, bajo el límite de 45 %. Hash `5d739c9acf8c7b1b5534f8ed16564e8b1f6abcf17da6271db4980ba558f9978c`; evidencia en `toefl-listening-set12-screen-20260904.json`. Se contrastaron las transcripciones legacy y los guiones de las 19 adiciones; los cinco intercambios legacy iniciales siguen pendientes de contraste auditivo humano. El candidato conserva IDs, claves, orden, prompts y audio y no se importó. Próximo paso: Set 13. Revisión académica, HR-06, build e integración siguen pendientes; sin push, deployment, migraciones, generación de audio ni servicios pagados.

### Continuidad TOEFL Mac mini — Set 13, 2026-09-04

Estado EN_CURSO. Se preparó un candidato documental de 34 ítems para Set 13, sin cambios de runtime. La pantalla automática pasó sus auto-pruebas y las cuatro métricas; el peor resultado es 38,24 % en palabras más largas, bajo el límite de 45 %. Hash `7abaf06d3c1b8c553e29eb3188374735e75195b9500d3971d89785b78bc546d9`; evidencia en `toefl-listening-set13-screen-20260904.json`. Se contrastaron las transcripciones legacy y los guiones de las 19 adiciones; los cinco intercambios legacy iniciales siguen pendientes de contraste auditivo humano. El candidato conserva IDs, claves, orden, prompts y audio y no se importó. Próximo paso: Set 14. Revisión académica, HR-06, build e integración siguen pendientes; sin push, deployment, migraciones, generación de audio ni servicios pagados.

### Continuidad TOEFL Mac mini — Set 14, 2026-09-04

Estado EN_CURSO. Se preparó un candidato documental de 34 ítems para Set 14, sin cambios de runtime. La primera proyección quedó apenas sobre el límite en caracteres más cortos y se corrigió sin rebajar controles. La pantalla final pasó las cuatro métricas; el peor resultado es 42,65 % en caracteres más cortos, bajo 45 %. Hash `8a4be388c3f89a4ad28fcfacc249b6b3817e4d8e5ce9d80ba838921885cec38d`; evidencia en `toefl-listening-set14-screen-20260904.json`. Se contrastaron las fuentes textuales disponibles; los cinco intercambios legacy iniciales siguen pendientes de contraste auditivo humano. El candidato no se importó. Próximo paso: Set 15. Revisión académica, HR-06, build e integración siguen pendientes; sin push, deployment, migraciones, generación de audio ni servicios pagados.

### Continuidad TOEFL Mac mini — Set 15, 2026-09-04

Estado EN_CURSO. Se preparó un candidato documental de 34 ítems para Set 15, sin cambios de runtime. La primera proyección conservó sesgo hacia respuestas cortas y se corrigió sin rebajar controles. La pantalla final pasó sus auto-pruebas y las cuatro métricas; el peor resultado es 41,18 % en caracteres más cortos, bajo el límite de 45 %. Hash `929d5fbe28a64df53a3a80ef434ca72c19b1bbf74a31b1c1dbe7d7502a43a964`; evidencia en `toefl-listening-set15-screen-20260904.json`. Se contrastaron las transcripciones legacy y los guiones de las 19 adiciones; los cinco intercambios legacy iniciales siguen pendientes de contraste auditivo humano. El candidato conserva IDs, claves, orden, prompts y audio y no se importó. Próximo paso: Set 16. Revisión académica, HR-06, build e integración siguen pendientes; sin push, deployment, migraciones, generación de audio ni servicios pagados.

### Continuidad TOEFL Mac mini — Set 16, 2026-09-04

Estado EN_CURSO. Se preparó un candidato documental de 34 ítems para Set 16, sin cambios de runtime. La pantalla automática pasó sus auto-pruebas y las cuatro métricas; el peor resultado es 43,63 % en palabras más largas, bajo el límite de 45 %. Hash `2fd291949684c763ba17a43f4d33f9195f17517afc649b3ebd00b7692735f544`; evidencia en `toefl-listening-set16-screen-20260904.json`. Se contrastaron las transcripciones legacy y los guiones de las 19 adiciones; los cinco intercambios legacy iniciales siguen pendientes de contraste auditivo humano. El candidato conserva IDs, claves, orden, prompts y audio y no se importó. Próximo paso: Set 17. Revisión académica, HR-06, build e integración siguen pendientes; sin push, deployment, migraciones, generación de audio ni servicios pagados.

### Continuidad TOEFL Mac mini — Set 17, 2026-09-04

Estado EN_CURSO. Se preparó un candidato documental de 34 ítems para Set 17, sin cambios de runtime. La pantalla automática pasó sus auto-pruebas y las cuatro métricas; el peor resultado es 44,12 % en caracteres más cortos, bajo el límite de 45 %. Hash `92b071b996be9f689d14a0b8375de818831412be0929340a5388ef9077d8a624`; evidencia en `toefl-listening-set17-screen-20260904.json`. Se contrastaron las transcripciones legacy y los guiones de las 19 adiciones; los cinco intercambios legacy iniciales siguen pendientes de contraste auditivo humano. El candidato conserva IDs, claves, orden, prompts y audio y no se importó. Próximo paso: Set 18. Revisión académica, HR-06, build e integración siguen pendientes; sin push, deployment, migraciones, generación de audio ni servicios pagados.

### Continuidad TOEFL Mac mini — Set 18, 2026-09-04

Estado EN_CURSO. Se preparó un candidato documental de 34 ítems para Set 18, sin cambios de runtime. La pantalla automática pasó sus auto-pruebas y las cuatro métricas; el peor resultado es 37,25 % en palabras más largas, bajo el límite de 45 %. Hash `df7ddd3f277c85da006b1cbd58a2221080aee219a3509fd6622feda8b088d727`; evidencia en `toefl-listening-set18-screen-20260904.json`. Se contrastaron las transcripciones legacy y los guiones de las 19 adiciones; los cinco intercambios legacy iniciales siguen pendientes de contraste auditivo humano. El candidato conserva IDs, claves, orden, prompts y audio y no se importó. Próximo paso: Set 19. Revisión académica, HR-06, build e integración siguen pendientes; sin push, deployment, migraciones, generación de audio ni servicios pagados.

### Continuidad TOEFL Mac mini — Set 19, 2026-09-04

Estado EN_CURSO. Se preparó un candidato documental de 34 ítems para Set 19, sin cambios de runtime. La pantalla automática pasó sus auto-pruebas y las cuatro métricas; el peor resultado es 41,18 % en caracteres más cortos, bajo el límite de 45 %. Hash `a4f800753bc867295361e2555b85eedadf81cbdf9992d497f497048c54fa955f`; evidencia en `toefl-listening-set19-screen-20260904.json`. Se contrastaron las transcripciones legacy y los guiones de las 19 adiciones; los cinco intercambios legacy iniciales siguen pendientes de contraste auditivo humano. El candidato conserva IDs, claves, orden, prompts y audio y no se importó. Próximo paso: Set 20 y luego validación agregada de 680 ítems. Revisión académica, HR-06, build e integración siguen pendientes; sin push, deployment, migraciones, generación de audio ni servicios pagados.

### Continuidad TOEFL Mac mini — Set 20, 2026-09-04

Estado EN_CURSO. Se preparó un candidato documental de 34 ítems para Set 20, sin cambios de runtime. La pantalla automática pasó sus auto-pruebas y las cuatro métricas; el peor resultado es 40,69 % en palabras más largas, bajo el límite de 45 %. Hash `4375b416bb87ef35550ca7484bed676696a8e9b4b2abf0bad02dc7009d552f1f`; evidencia en `toefl-listening-set20-screen-20260904.json`. Se contrastaron las transcripciones legacy y los guiones de las 19 adiciones; los cinco intercambios legacy iniciales siguen pendientes de contraste auditivo humano. El candidato conserva IDs, claves, orden, prompts y audio y no se importó. Próximo paso: validación de candidatos 2–20, proyección de 680 ítems y paquete actualizado HR-06. Revisión académica, build e integración siguen pendientes; sin push, deployment, migraciones, generación de audio ni servicios pagados.

### Continuidad TOEFL Mac mini — validación agregada, 2026-09-04

Los candidatos documentales Sets 2–20 coinciden con sus 19 hashes del tracker, contienen 646 ítems válidos y proyectan únicamente texto de opciones. Junto con el Set 1 ya aplicado, la proyección reúne 680 IDs únicos. Los 20 sets pasan individualmente el límite 0,45 y el agregado pasa las cuatro métricas: palabras largas 28,38 %, palabras cortas 26,91 %, caracteres largos 21,18 % y caracteres cortos 35,69 %. Evidencia en `toefl-listening-all-candidates-screen-20260904.json`; reproducción con `scripts/check-toefl-listening-all-candidates.mjs`. Esto es una pantalla automática documental: no importa candidatos, no modifica runtime y no sustituye la revisión académica ni la escucha humana.

### Continuidad TOEFL Mac mini — paquete HR-06 actualizado, 2026-09-04

Estado `PENDIENTE_REVISION_HUMANA`. El nuevo contrato `toefl-sectional-hr06-length-review-candidate-20260904.json` liga la revisión al snapshot `2b6bd7f9d911e4551ceac988e495a904f5e76f96`; SHA-256 `5943893930224895b1d0878abbb075a61460030442a2888ffa3bb8eddaf6a820`. El paquete `toefl-sectional-hr06-length-review-packet-20260904.md` conserva la muestra fija Set 1/5/10/15/20/9. Se requiere aprobación académica de los 646 ítems candidatos Sets 2–20 antes de importarlos. Como aún no están en el runtime, producto y académico deben completar la muestra de extremo a extremo después de una importación autorizada. La automatización de curaduría se pausa al cerrar este paquete.
### 6 de septiembre de 2026

- La captura unificada de leads quedó `DESPLEGADA`. ICFES/SAT ya no son los únicos
  runners que bloquean el resultado hasta guardar contacto: IELTS, TOEFL, Goethe,
  DELF, CILS/CELI, CELPE-Bras, Cambridge y TOPIK exigen nombre, correo válido y
  WhatsApp plausible. El panel también recupera entregas históricas con correo sin
  inventar teléfonos ausentes.
- La rama local `codex/unify-exam-leads-20260905`, basada en `5af12736`, se integró en
  `main` como `3a12afb2`. No se publicó una rama remota separada.
- No hubo migración de Supabase: se reutilizaron la tabla `leads` y sus políticas.
- Pasaron 3 pruebas nuevas del contrato de captura, TypeScript global, ESLint acotado
  sin errores, guardianes de catálogo/admin/hub, regresiones IELTS/TOEFL y el build
  Webpack de 2.515 páginas.
- El deployment Vercel `BzFtiYxJbynNtcbaRCNMDb9DBKjN`
  (`idiomaswl-5fubkrjhg-idiomaswlduartekorzhs-projects.vercel.app`) quedó `READY` en
  12 min 4 s.
- El smoke productivo devolvió HTTP 200 en IELTS Set 1, TOEFL Set 1 y Goethe A1-1; el
  panel administrativo redirigió correctamente a `/login` y terminó en HTTP 200. No
  se creó ningún lead ficticio en producción.

### 7 de septiembre de 2026

- La curaduría y la nueva experiencia de práctica TOEFL quedaron `DESPLEGADAS`. Los
  candidatos de Listening de los Sets 2–20 (646 ítems) y el conjunto completo de 680
  listas conservan las opciones aprobadas académicamente por Zhanna Korzh; los
  guardianes verifican texto, claves, orden, persistencia y ausencia de pistas
  sistemáticas por longitud.
- La biblioteca de práctica abre primero el catálogo y los sets. Reading, Listening,
  Writing y Speaking usan la interfaz nueva en inglés; Listening y Speaking permiten
  reproducir, pausar, continuar y repetir audios, avanzar o retroceder libremente y
  continuar sin respuesta, escucha ni grabación.
- La rama `codex/toefl-curation-mac-mini-20260904` quedó respaldada en GitHub e integrada
  en `main` mediante `6fc6cd14ad06fbd43c22f4302aecc1174d8cf675`, después de incorporar
  `3106450d` y conservar ambos registros de continuidad.
- Pasaron el `prebuild` completo, el catálogo protegido, TypeScript, SEO, los guardianes
  TOEFL, 14 pruebas sobre las 680 listas de Listening y el build Turbopack de 2.517
  páginas.
- El deployment Vercel `i4af6f7B34vxmCtZtAuc4H9PMJhf`
  (`idiomaswl-rb1ff17g5-idiomaswlduartekorzhs-projects.vercel.app`) quedó `READY` en
  11 min 33 s con fuente GitHub `main`.
- El smoke productivo devolvió HTTP 200 en `/practica/toefl/ejercicios`,
  `/practica/toefl/speaking?set=3` y
  `/practica/toefl/reading/formato-2026/complete-the-words`. En Speaking Set 3 se
  verificó el estado `Pause` durante reproducción y navegación a la frase 2 mientras
  el audio seguía activo.

### 7 de septiembre de 2026 — plantilla visual transversal de práctica TOEFL

- La unificación visual quedó `DESPLEGADA` desde `main` en
  `35511319b2fb196524d70b69cbd8c835452e1bae`. Reading, Listening, Writing y Speaking
  comparten marco de ruta, catálogo de sets y encabezado de sesión; cada sección
  conserva un color propio sin cambiar la geometría ni la navegación.
- La plantilla reutilizable vive en `src/components/exam-practice/` y su contrato de
  extensión para futuros idiomas y exámenes quedó documentado en
  `docs/PRACTICE-UI-TEMPLATE.md`. El guardián TOEFL exige su uso en las nueve rutas
  activas de ejercicios.
- Pasaron `prebuild`, catálogo protegido, TypeScript, ESLint acotado, guardián de UI,
  14 pruebas de Listening y el build Webpack de 2.517 páginas. El intento Turbopack
  local se detuvo sin error tras no producir progreso; Webpack completó todo el build.
- Vercel completó el deployment `dpl_2WTDNXZTB4Thtifz6Q3oodoCo3L2` con fuente GitHub
  `main`. El smoke productivo devolvió HTTP 200 en el hub y en una sesión de Reading,
  Listening, Writing y Speaking; el HTML público contiene `PracticeRouteShell`,
  `PracticeSetCatalog` y `PracticeSessionHeader` donde corresponde.
- En Speaking Set 3 se verificaron audio en estado `Pause`, botón `Next` habilitado,
  navegación a `Sentence 2` durante reproducción y consola del navegador sin errores.

### 7 de septiembre de 2026 — quizzes multilingües de tiempos verbales

- El sistema de práctica de tiempos verbales quedó `DESPLEGADO` desde `main` en
  `e98ea5656556eabaaf6e61019bd4372e26695e5c`. La rama de trabajo
  `codex/quiz-verbos-aleman-mac-mini-20260904` permanece respaldada en GitHub.
- Los ocho idiomas y sus 92 formas comparten selección mixta intercalada y limitada,
  etiquetas ocultas durante el ejercicio, revisión con respuestas precargadas y seis
  niveles con escenas independientes. El nivel 5 exige producción de oración completa;
  alemán conserva además la decisión separable/inseparable y el nivel 6 usa historias
  extensas de producción escrita.
- El `prebuild` completo, la línea base de producción, el catálogo de 465 temas,
  TypeScript, 36 pruebas de datos y los harness de estructura, pedagogía y usuario
  promedio pasaron. El build Webpack compiló y generó 2.517 páginas estáticas.
- Vercel completó el deployment `dpl_2Pz2w2HhJV7aQJTPp7wSdgUFK9NT` con fuente GitHub
  `main`; el alias verificado es `https://www.idiomaswl.com`.
- El smoke productivo pasó 17/17 escenarios: recorrió la revisión precargada y los seis
  niveles en italiano, inglés, francés, portugués, alemán, ruso, japonés y coreano;
  auditó todas las formas del nivel 5, comprobó edición normal y verificó la mezcla de
  dos tiempos sin revelar etiquetas. No hubo errores de página.
- No se añadieron migraciones ni variables de entorno.

### 7 de septiembre de 2026 — SEO del superhub TOEFL

- La auditoría de Search Console fijó una línea base de 237 impresiones, 0 clics y
  posición media 25,1 para consultas que contienen `toefl` entre el 9 de agosto y el
  5 de septiembre. `/examenes/toefl` concentró 206 impresiones; `simulacro toefl`
  quedó como la oportunidad más cercana, en posición media 11,5.
- La rama `codex/toefl-superhub-seo-audit-20260907` quedó respaldada en GitHub e
  integrada por fast-forward en `main` como
  `b0eae043bbcf116721744f011f9acb9f5b43bc13`.
- El hub publica el título `Simulacro TOEFL gratis 2026: 20 exámenes de práctica`,
  una ruta visible de 14 recursos y un `ItemList` generado desde esa misma fuente.
  Las bibliotecas con `?set=` declaran la URL base como canonical y los dos hubs de
  práctica en inglés publican metadata y señal `lang` coherentes.
- Pasaron catálogo protegido, TypeScript, guardián de hubs, fragmentos SEO y el build
  Webpack de 2.517 páginas. La revisión local y el HTML productivo comprobaron un H1,
  14 enlaces visibles y 14 entradas estructuradas.
- Vercel completó el deployment
  `dpl_5pbyqWSjgvS8n3VFv8qKPkPFS2Yp`
  (`idiomaswl-hoxn55dna-idiomaswlduartekorzhs-projects.vercel.app`) con fuente GitHub
  `main`, estado `READY` y duración de 11 min 13 s. El preview redundante del mismo
  commit se canceló sin afectar la rama ni producción.
- El smoke productivo devolvió HTTP 200 en `/examenes/toefl`, `/practica/toefl` y
  `/practica/toefl/ejercicios`. Las tres URLs sirvieron sus canonicals esperados; el
  hub sirvió el `ItemList` 14/14 y Vercel mostró cero errores, advertencias o fallos
  fatales en la ventana posterior al despliegue.

### 8 de septiembre de 2026 — membresías Xpress y clases opcionales

- El comercio de Xpress quedó `DESPLEGADO` desde `main` en
  `e1f04f9041057a91818dd99ad44eeb9e2cac59b8`. Los estudiantes de examen pueden comprar
  30 días de simulacros con corrección automática por $49.000 o feedback docente por
  $99.000; el cambio del plan automático al docente cuesta $50.000 durante el mismo
  periodo y no genera renovación automática.
- La página protegida `/suscripcion/examenes` guarda la orden antes de abrir Wompi,
  exige aceptar condiciones y privacidad, verifica la transacción con la API privada
  del proveedor y activa acceso únicamente ante un estado `APPROVED`. El webhook,
  la cola de conciliación y los trabajos idempotentes conservan pagos y reintentan los
  correos del estudiante y de los responsables.
- Las migraciones `20260909000500_xpress_memberships_wompi.sql` y
  `20260909003500_xpress_membership_indexes.sql` quedaron aplicadas en el proyecto
  Supabase `ivqeokuxgxemhydvopdd`. Una prueba transaccional en producción comprobó pago
  pendiente sin acceso, pago aprobado con una sola membresía, notificación repetida sin
  duplicado y estado aprobado sin regresión; todos los datos de prueba se revirtieron.
- Desde la membresía y el panel aparece `Comprar clases`, que abre el flujo de clases
  existente con idioma, objetivo de examen y plan Esencial de 4 semanas preseleccionados
  (precio vigente desde $320.000). Las clases conservan su orden, reglamento y cobro
  independientes de la membresía.
- Pasaron 19/19 pruebas de Wompi, configuración, checkout, recuperación y Xpress; el
  catálogo protegido verificó 465 temas, TypeScript y ESLint acotado quedaron limpios,
  y el build Webpack generó 2.524/2.524 páginas.
- Vercel completó el deployment `dpl_CyyCQjuXX81b9f57VoDhg2Dm2xEs` desde GitHub
  `main`; el preview redundante del mismo commit fue omitido sin afectar producción.
  El smoke en `https://www.idiomaswl.com` comprobó `/registro` en HTTP 200, las diez
  familias de examen y ambos precios después de seleccionar examen, redirección 307 de
  `/suscripcion/examenes` a login sin sesión y respuesta 401 de `/api/xpress-orders`
  para una solicitud no autenticada. No se realizó ningún cobro real durante la prueba.

### 12 de septiembre de 2026 — renovaciones automáticas de Xpress

- Xpress quedó `DESPLEGADO` desde `main` en `5c179597afd956555048b6dd4b867de0e6a038b4`,
  con la implementación principal en `6ddd8a0d7e2725cad29044f52aed6b9ba9e8404c`.
  El examen individual de $12.000 sigue siendo un pago único; los planes de $49.000 y
  $99.000 se cobran por periodos sucesivos de 30 días hasta que el estudiante cancele
  la renovación desde su panel.
- La tarjeta se tokeniza y permanece en Wompi. WeLearn conserva únicamente el ID de la
  fuente de pago. Cada periodo usa una orden y referencia únicas, conciliación durable,
  límite de reintentos, notificaciones idempotentes y acceso solo después de `APPROVED`.
  La cancelación impide cobros futuros y conserva el acceso ya pagado hasta su vencimiento.
- Las migraciones `20260912110000_xpress_recurring_subscriptions.sql`,
  `20260912113000_xpress_recurring_indexes.sql`,
  `20260912114500_xpress_finalize_cancellations.sql` y
  `20260912115500_xpress_cancel_guard.sql` quedaron aplicadas en Supabase
  `ivqeokuxgxemhydvopdd`. Las tablas nuevas tienen RLS, sin lectura para `anon` o
  `authenticated`, y al cerrar la validación no contenían suscripciones ni órdenes
  recurrentes ficticias.
- Pasaron 12/12 pruebas de comercio y base de datos, TypeScript, ESLint acotado, el
  guardián de 465 temas y el build Webpack de 2.525 páginas. GitHub aprobó
  `baseline-and-types` y `production-build`. Vercel completó
  `dpl_2B6XEgp8pkDSQc64Agpxdh3BzdZL` desde GitHub `main`.
- El smoke productivo comprobó `/registro` en HTTP 200, redirección 307 de
  `/suscripcion/examenes` a login sin sesión, redirección 303 del alta de suscripción
  anónima a login, respuesta 401 al cancelar sin sesión y respuesta 401 del cron sin
  secreto. No se tokenizó ninguna tarjeta ni se realizó un cobro real.

### 12 de septiembre de 2026 — contratación de clases desde el registro

- El flujo de clases quedó `DESPLEGADO` desde `main` en
  `efacc498314037d554bbc1531d9463c0b2b8bb72`. Tanto Idioma general como Preparación
  para un examen con profesor exigen escoger uno de los cinco planes y pasan
  directamente al reglamento; la cuenta ya no se crea antes de contratar las clases.
- El formulario permanece bloqueado hasta aceptar el reglamento. Después solicita
  nombre, correo, WhatsApp, ciudad y país, dirección, propósito del curso, pagador y
  firma electrónica. La firma debe coincidir con el nombre del pagador y la orden
  conserva la versión, el texto exacto y la huella SHA-256 del reglamento aceptado.
- Wompi sigue recibiendo el pago solamente después de guardar la orden. La cuenta se
  crea tras un pago `APPROVED`; si el correo ya pertenece a un estudiante, la orden se
  vincula a ese perfil. Los correos de bienvenida y notificación conservan sus trabajos
  idempotentes y la cola de conciliación mantiene los reintentos ante interrupciones.
- El prebuild completo, TypeScript, el build Webpack y los guardianes de producto
  quedaron verdes. Vercel completó la compilación GitHub
  `DwH1zaAtuWpbSQRNFTCerDJmAv6R` y promovió el resultado a producción.
- La prueba Chromium sobre `https://www.idiomaswl.com` pasó 4/4 recorridos: selección
  obligatoria del producto, tres precios autodidactas, idioma general hacia reglamento
  y examen con profesor con plan Impulso. También comprobó que los datos y la firma se
  muestran únicamente tras aceptar las reglas. No se creó una orden ni se realizó un
  cobro real.

### 12 de septiembre de 2026 — IELTS Academic Sets 1–20

- Los 20 mocks quedaron `DESPLEGADOS` desde `main` en
  `1e151ba29f604c043e7e0ae8eb5f88236785615e`. Vercel completó el deployment
  `Bqc8EfzzfBJTdvk3pDkmDNiHBnak`
  (`idiomaswl-poyugymug-idiomaswlduartekorzhs-projects.vercel.app`) desde GitHub
  `main`, estado `READY`, y promovió el resultado a `https://www.idiomaswl.com`.
- El gate consolidado dejó 20/20 sets en `RELEASE_READY`, sin incidencias P0, P1 o P2.
  Pasaron catálogo protegido, TypeScript, 78 pruebas IELTS, auditoría estricta de las
  cuatro destrezas y sus hojas de respuesta, evidencia Listening para 800 preguntas,
  visuales de Writing ligados por hash, captura de lead y build Webpack.
- El smoke productivo devolvió HTTP 200 para el hub y los 20 runners. Los 20 masters
  respondieron como `audio/mpeg`; los Sets 1, 13 y 20 coincidieron byte por byte con
  los aprobados (`323df1c7…`, `d787b6c5…`, `7cfc9cb0…`). El visual Writing Set 4
  también coincidió byte por byte. Home, Práctica, Precios, Blog, login, TOEFL, SAT y
  Escucha Inglés A1 pasaron como regresiones públicas.
- Los 12 masters sustituidos se conservaron como banco recuperable en
  `USB DISK/WELEARN_ARCHIVO_2026-08-31/Media_Documents/ielts-legacy-listening-before-20-set-release-2026-09-12`.
  Son 138.596.023 bytes y su manifiesto lógico tiene SHA-256
  `e699f482e044c746dc05f2fa6a637c7234385f841c267788503e92c379fb2d30`;
  reutilizarlos exige nueva correspondencia Q1–Q40, QA técnico, ASR y revisión humana.
- La rama histórica `archive/ielts-20-set-release-20260912` permanece en GitHub. El
  blueprint de fábrica deja preparados Sets 21–40 sin autorizar generación ni gastar
  créditos: piloto primero, lotes de dos, reserva de crédito del 20 % y todos los gates
  académicos/técnicos antes de ElevenLabs.

### 19 de septiembre de 2026 — práctica libre IELTS Listening Sets 1–20

- La práctica por secciones quedó `DESPLEGADA` desde `main`. La funcionalidad entró en
  `2875f248f627f943ef666ad32ba359d36c5fa900` y la corrección editorial final en
  `270295f457ba3bec3d7bdb8e37cd33a06a1fbb1f`. Vercel publicó este último commit
  como `dpl_3ZNcUjaZrUF7DcvZBpZaQtnmBKrq`, estado `READY`, en
  `https://www.idiomaswl.com` desde GitHub `main`.
- `/practica/ielts/listening` explica el formato y
  `/practica/ielts/listening/simulacros` ofrece los 20 sets. Cada runner reutiliza el
  audio y las 40 preguntas del mock auditado, permite escuchar varias veces, pausar,
  retroceder, adelantar y cambiar de parte sin cronómetro, puntúa en el servidor y
  descarga un PDF A4 con preguntas y hoja de respuestas en blanco.
- El gate de publicación permaneció en 20/20 `RELEASE_READY`, con 20/20 audios ligados
  por hash y auditoría estricta 20/20 sin P0, P1 ni P2. Pasaron siete pruebas de la
  práctica seccional, TypeScript, el catálogo protegido de 465 temas y el build Webpack
  de 2.556 páginas. Las claves y transcripciones no pasan al navegador.
- El smoke público comprobó el Set 20 con cuatro partes de diez respuestas, MP3 de
  29:05 que avanza y se pausa; el Set 4 con partes de 10/10/7/13, corrección del
  servidor de un intento vacío a 0/40 y banda estimada con desglose por parte. El PDF
  del Set 4 se descargó en ocho páginas A4.
- La instrucción de Listening Part 3 del Set 4 ahora muestra 21–27 en la práctica,
  en el mock completo y en la página 4 del PDF, conforme a Q21–Q27. La fuente académica
  aprobada se conserva intacta; una excepción de presentación exacta y un test sobre
  los 20 sets evitan desactualizar la aprobación humana y detectan nuevos rangos erróneos.

### 12 de septiembre de 2026 — panel académico del estudiante y seguimiento docente

- La rama aislada `codex/student-dashboard-20260912` queda `PENDIENTE DE REVISIÓN`; no
  está integrada en `main` ni desplegada. Reúne el acceso de Xpress, los reportes que el
  estudiante ya pagó y las clases contratadas en un panel privado ligado al usuario
  autenticado.
- El panel calcula una curva solo con intentos comparables de la misma familia de examen,
  y muestra promedio, tendencia, habilidades fuertes, aspectos por mejorar, días activos
  en los últimos 30 días y constancia actual. Las métricas salen de
  `exam_submissions.skills` y `daily_activity`; cuando faltan datos, la interfaz lo dice y
  no inventa resultados.
- Cada estudiante con acompañamiento puede recibir asignaciones con instrucciones, fecha
  y material. El estudiante solo lee y marca sus propias tareas mediante RLS; los perfiles
  autodidactas no admiten tareas. La ficha administrativa exige la lista autorizada de
  administradores y reúne progreso, historial, actividad y creación o cancelación de
  asignaciones.
- La migración `20260919195421_student_assignments.sql` se aplicó en el
  Supabase productivo el 19 de septiembre. La validación local pasó 10/10 pruebas funcionales, la prueba
  transaccional de pagos y RLS, TypeScript, ESLint, el guardián de 465 temas y 4/4
  recorridos Chromium. El build Webpack también quedó verde antes de esta revisión final.

### 19 de septiembre de 2026 — cierre técnico del panel Xpress, pendiente de aprobación visual

- `codex/student-dashboard-20260912` sigue aislada: no se ha integrado en `main`, no hay
  despliegue del dashboard y no se han hecho cobros de prueba reales. La vista de revisión
  de escritorio y móvil fue compartida con David; su aprobación visual del dashboard
  sigue pendiente.
- El registro del intento pagado, el consumo de un crédito y la creación de la solicitud
  de revisión ahora ocurren en una sola transacción de Supabase, con separación de
  sandbox/producción, bloqueo ante duplicados y verificación de propietario. Un enlace
  directo al reporte comprueba el usuario y el derecho persistido aunque el intento ya
  no esté entre los resultados recientes. La antigua ruta de progreso deja de mostrar
  resultados sin verificar la compra.
- La identidad administrativa requiere ahora correo confirmado además de pertenecer a
  la lista privada; la cuenta institucional de estudiante no recibe privilegios de
  administrador. Las clases compradas por correo solo se asocian a una identidad con
  correo confirmado.
- La revisión personalizada del plan de $99.900 tiene una bandeja privada para José y
  Zhanna, plazo de 24 horas desde la entrega y cuatro campos de devolución. El estado
  «entregado» solo se muestra cuando esa devolución queda guardada por un administrador;
  el estudiante la lee en su reporte privado. Queda por verificar el proceso operativo
  de atención del plazo con cuentas reales antes de publicar el plan.
- Un alumno que solo compró clases ve su plan, la siguiente asignación, prácticas
  completadas y días de actividad en el mismo diseño, sin tarjetas de suscripción Xpress
  ni simulacros a cero. La ruta antigua de progreso se redirige al panel unificado.
- Las migraciones `20260919195406_xpress_personalized_feedback_prices.sql`,
  `20260919195421_student_assignments.sql`,
  `20260919195432_xpress_submission_access_atomic.sql` y
  `20260919195444_xpress_feedback_review_workflow.sql` se aplicaron en ese orden al
  Supabase productivo el 19 de septiembre; la lista remota y las tablas y función
  transaccional se verificaron antes de integrar el código.
- El asesor de seguridad de Supabase informó que la protección contra contraseñas
  filtradas está desactivada. Requiere activarse en la configuración de Auth; no depende
  de estas migraciones. Los avisos de tablas de pagos sin políticas RLS corresponden a
  tablas privadas accesibles solo con `service_role`.
- Pasaron 27 pruebas de comercio, Wompi, registro y acceso administrativo; 12 pruebas
  del dashboard; la prueba transaccional con PGlite; TypeScript; ESLint de los archivos
  nuevos; el guardián de 465 temas; 4/4 recorridos Chromium; y el build de producción
  Webpack. El recorrido Chromium incluye ahora 5/5 vistas, también clases con profesor.
  Las capturas locales no mostraron errores de página ni superposición de Next.

### 19 de septiembre de 2026 — práctica IELTS por habilidad

- Las cuatro habilidades se reúnen en `/practica/ielts#destrezas`. Listening conserva
  su práctica por partes, audio repetible, corrección en servidor y PDF; Reading,
  Writing y Speaking ofrecen los 20 sets auditados de forma separada, sin cronómetro
  y con navegación libre entre pasajes, tareas o partes.
- Reading presenta los tres pasajes y las 40 respuestas de cada set, y al terminar
  muestra aciertos y banda estimada. Writing permite redactar Task 1 y Task 2 y
  revisar borradores y recuento de palabras. Speaking permite grabar y reproducir
  las tres partes mientras la página siga abierta. Writing y Speaking no asignan
  una banda automática ni capturan leads en este modo libre. El mock completo
  conserva su flujo anterior.
- La implementación entró en `main` con
  `e9eca3788abdc864e0728e8cc73bb3db9f7f2037`. El build Webpack, TypeScript,
  catálogo protegido, controles SEO, siete pruebas de Listening y la validación
  de Reading/Writing/Speaking de los 20 sets pasaron localmente.
- Vercel publicó `dpl_5sWkQgDuqBTKU38wiPFg6M8fTMfJ` desde ese commit de `main`,
  estado `READY`, asignado a `https://www.idiomaswl.com`.
- El smoke público confirmó `/practica/ielts#destrezas`, las bibliotecas de
  Reading, Writing y Speaking con Sets 1–20, Reading Set 1 en modo libre con
  tres pasajes y 40 respuestas, Writing Set 4 con Task 1 y su gráfica,
  Speaking Set 1 con tres partes sin cronómetro, y el mock completo Set 1
  con sus cuatro secciones y 164 minutos.

### 19 de septiembre de 2026 — cierre de seguridad y UX IELTS

- El cambio funcional quedó en `main` con
  `deef5f87d537c94d08db95f34a787f14d8180ecd`. Vercel lo publicó como
  `dpl_J4ATo9rziFxV9SssvzFe8oDLSjeJ`; el contexto de GitHub terminó en
  `success` y `https://www.idiomaswl.com` sirvió la nueva API de Reading.
- El runner del mock completo ya no envía claves ni transcripciones antes de la
  entrega. Tras verificar el token y los audios, el servidor entrega el mock de
  revisión. Reading por habilidad puntúa en el servidor, valida versión y
  campos de respuesta, y solo devuelve aciertos y banda estimada.
- Los 20 payloads sin claves, los 20 contratos de Reading 40/40 y la identidad
  entre mock servido y mock de revisión pasaron la nueva prueba del harness.
  También pasaron el catálogo protegido, TypeScript, el build de producción
  Webpack, los checks de GitHub y `npm audit` con cero vulnerabilidades tras
  actualizar Next.js a 16.3.5 y sus dependencias transitivas.
- El smoke público comprobó las cuatro bibliotecas Sets 1–20; controles de
  Listening; navegación y revisión de Reading, la imagen y el editor de Writing,
  y las partes y revisión de Speaking;
  el mock completo; Reading Set 20 en móvil; ausencia de claves en HTML; rechazo
  de versión obsoleta y de token de entrega inválido. La API de Reading devolvió
  40/40 y banda 9 en Sets 1 y 20 con solicitudes cotejadas localmente. No se
  creó una entrega real con datos de contacto ni audio de prueba.

### 19 de septiembre de 2026 — registro, pagos Xpress y panel del estudiante

- El panel privado, la ficha administrativa, las asignaciones y el acceso persistente a
  exámenes pagados entraron en `main` mediante PR #11, commit
  `4ae26acd58865f22c8db6ab796dc422c5e429278`. El despliegue de producción
  `dpl_BXAZM8aWbXr5mEsx4NDuTc6N7uNP` quedó `READY` y asignado a
  `https://www.idiomaswl.com`. La corrección de la promesa visible del plan docente
  entró después mediante PR #12, commit `26d5696ea02c218e30cc51e827611291ae4d9106`.
- El registro público exige idioma, objetivo, examen cuando corresponde, modalidad y
  plan antes de crear cuenta. Xpress muestra $12.900 por un simulacro (pago único),
  $49.900 por periodos renovables de 30 días con corrección automática y $99.900 por
  periodos renovables de 30 días con revisión de tutor dentro de las 24 horas siguientes
  al envío. Los cursos con profesor muestran sus propios planes y el reglamento antes
  del formulario y del pago.
- Las cuatro migraciones de Xpress, asignaciones, registro transaccional de intentos y
  revisión docente, enumeradas arriba, están aplicadas en el Supabase productivo.
  Las pruebas de comercio, acceso y panel pasan 24/24; el registro pasa 4/4 en Chrome;
  TypeScript, prebuild, catálogo protegido y build Webpack local pasan. Los checks de
  GitHub de PR #11 y #12 pasaron.
- Smoke público sin cuenta ni cobro: `/registro` exige selección, muestra los tres
  precios y deja llegar a la creación de cuenta; la preparación con profesor llega a
  `/precios` con plan, precio y reglamento, que bloquea los datos hasta confirmar su
  lectura. `/dashboard/student` y `/dashboard/admin` llevan a `/login` sin sesión.
  Tras la corrección se volvió a verificar en el dominio público que el plan de
  $99.900 anuncia la revisión de un tutor dentro de 24 horas y no menciona IA.
  **No se hizo una transacción real en Wompi**; la entrega de una revisión humana dentro
  de 24 horas todavía requiere seguimiento operativo con estudiantes reales.
- El despliegue final del texto corregido, `dpl_7LhvCrv4vzSW1YRxVH3kncRu8YaJ`,
  quedó `READY` el 19 de septiembre de 2026 a las 16:11 COT desde el commit
  `26d5696ea02c218e30cc51e827611291ae4d9106` de `main`, con
  `https://www.idiomaswl.com` asignado.
- La tarjeta de `/practica` se actualizó en
  `6a46f88ae8bc1abcbdd343e2b19ed508496117d2` para anunciar cuatro habilidades
  y 20 sets sin prometer corrección automática de Writing/Speaking. Pasó el prebuild
  completo y el build Webpack de 2.564 páginas. Vercel publicó este commit como
  `dpl_6vPv3ZMscZMHiYEosoHfJpAdEUvN`, estado `READY`, en
  `https://www.idiomaswl.com`. El smoke público abrió la tarjeta actualizada y
  llegó desde ella al hub con las cuatro rutas.

### 20 de septiembre de 2026 — interfaz de práctica y cuadernos PDF de exámenes

| Trabajo | Rama / base | Estado | Responsable y alcance | Validación, integración y producción |
|---|---|---|---|---|
| Práctica TOEFL, IELTS y Goethe; PDFs por destreza | `codex/exam-ui-pdf-unification-20260920` / `4f9b8c9aa0ae54890ae23a92f7071cd40c42831e`; base `f957d1b12823a8d4bb3950336e77724a8eca11fb` | `DESPLEGADO` | Codex; hubs y librerías de sets, corredores de práctica, `src/app/globals.css`, generador PDF y guardianes. Sin migraciones, variables ni activos externos nuevos. Decisión: `MERGE` vía [PR #17](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/17). | Revisión visual de escritorio y móvil, PDFs reales de los tres exámenes, 47 sets bajo contrato, catálogo protegido, TypeScript, prebuild y build Webpack de 2562 páginas aprobados. SHA integrado en `main`: `fed94902b1e95eaee880a54cd14da6a2a7b524e7`. Vercel producción `dpl_CuCHrbtVuz3ErCMM2prD1XUzUUYF`, `READY`, asignado a `www.idiomaswl.com` el 20 de septiembre de 2026. Smoke: 9/9 rutas HTTP 200 (hubs, bibliotecas y simulacros de los tres exámenes); intros de Goethe Lesen e IELTS Writing con PDFs visibles; TOEFL con PDFs de cuatro destrezas. PDF TOEFL Reading descargado de producción: 12 páginas, tres bloques, sin clave de respuestas. |

### 27 de septiembre de 2026 — cuadernillos Goethe completos y Antwortbogen

- Goethe A1, A2 y B1 permiten descargar cada Teil por separado o reunir todos los
  Teile de una destreza en un solo PDF. Lesen y Hören terminan con numeración
  continua y `Antwortbogen`; Schreiben agrega una hoja pautada por tarea y
  Sprechen un `Notizblatt`. Las hojas siguen siendo copias del estudiante sin
  claves, soluciones ni transcripciones.
- El cambio entró en `main` con
  `881c8621e92db330f8fad785472a72bcd781fd6f`. Vercel completó el deployment
  [`9aVC8xLMnsabFtZ6kRHGtgfLQirf`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/9aVC8xLMnsabFtZ6kRHGtgfLQirf),
  y el pipeline posterior de `main` en `c3e9938f48e761d90189212592b35dc867a062a4`
  terminó correctamente.
- El contrato PDF aprobó 70 sets; también pasaron los harness A1, A2 y B1,
  catálogo protegido, TypeScript y build Webpack. El smoke público confirmó
  ambos botones en A1/A2/B1 y descargó Lesen A2 completo: 9 páginas A4, cuatro
  Teile y `Antwortbogen` 1–20.

### 30 de septiembre de 2026 — escritura japonesa A1

- La entrega queda `DESPLEGADA` en producción desde `main` en
  `1a60c184d39652ea406c5423ac08f1c26136479b`. El despliegue de Vercel
  `dpl_baTWnqPGPYiHDNvoPpgBXbENYbx1` terminó `Ready` en 7 min 36 s y asignó
  `www.idiomaswl.com`. La implementación funcional está contenida en
  `c78fda0f382894acf9c6461c9a9b6f5caec61e4d`; la rama de respaldo es
  `codex/japanese-scripts-a1-20260930`.
- Las tres rutas comparten una interfaz coherente con Idiomas WeLearn, cinco
  etapas de aprendizaje, práctica aleatoria en ambas direcciones, corrección
  inmediata y navegación accesible. Incluyen 112 animaciones de trazos, 84 MP3
  de ElevenLabs, tres tablas visuales, tres imágenes editoriales, tres PDF A4 y
  tres paquetes ZIP con licencia y atribución de AnimCJK.
- Pasaron el guardián japonés con `84/84` audios, el catálogo de 465 temas,
  ESLint, TypeScript, el prebuild global, los bancos protegidos y el build
  Turbopack de 2.588 páginas. La revisión de navegador comprobó las tres rutas,
  escritura y selección múltiple, audio, doce recursos HTTP 200 y móvil sin
  desbordamiento. Los 27 folios PDF se renderizaron y revisaron sin cortes,
  solapamientos ni glifos rotos.
- El smoke test posterior al despliegue confirmó las tres rutas y los recursos
  PDF, PNG, ZIP, JPEG, MP3 y SVG con HTTP 200; los ejercicios de escritura y
  opción múltiple corrigieron correctamente en hiragana, katakana y kanji. La
  auditoría WCAG A/AA no reportó violaciones automáticas y los logs del
  despliegue mostraron 0 warnings, 0 errores y 0 fallos fatales.

### 30 de septiembre de 2026 — gramática japonesa A1 completa

- La implementación funcional quedó integrada en `main` mediante
  `4d4615db9c232ae9a6a59138536607639cf98e92`; la rama de respaldo es
  `codex/japanese-a1-grammar-complete-20260930`. La ruta de gramática pasó de
  21 a 28 temas, con siete temas nuevos y 786 interacciones de práctica. Los
  25 temas gramaticales usan cinco etapas: comprender, mapa visual, paso a
  paso, práctica progresiva y recursos; hiragana, katakana y kanji conservan
  su experiencia especializada ya aprobada.
- Se produjeron 25 modelos MP3 con ElevenLabs, 25 mapas PNG, seis imágenes
  editoriales y 25 cuadernos PDF A4 de seis páginas cada uno. Sumados a la
  entrega de escritura, Japonés A1 dispone de 109 audios y 28 PDF de gramática.
  Los 150 folios nuevos se renderizaron y revisaron sin páginas en blanco,
  cortes, solapamientos ni glifos dañados.
- Pasaron el guardián japonés (`28` temas, `786` interacciones, `25` PDF,
  `25` mapas y `25` audios), TypeScript, ESLint dirigido, prebuild completo y
  el build Turbopack de 2.595 páginas. Se regeneraron las fuentes japonesas
  locales para cubrir todos los glifos utilizados.
- El ajuste `e250c7301a8de9c649dc9064abd4bcdfbdce2366` anuló desde `vercel.json` una
  regla obsoleta de “Ignored Build Step” que estaba cancelando los pushes de
  `main`. El ajuste móvil final quedó en
  `17d27761400ab128297c402a737064ab0770c6a0`: a 390 px el documento mide 390 px
  y no presenta elementos fuera del viewport.
- El deployment funcional verificado de Vercel
  [`dpl_HTbwrfCxaobSKSvvPXeWrEb38EBk`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/HTbwrfCxaobSKSvvPXeWrEb38EBk)
  terminó correctamente y quedó asignado a `https://www.idiomaswl.com`. El
  smoke posterior verificó 104/104 objetivos públicos: índice, 28 lecciones y
  75 recursos nuevos. La revisión de navegador confirmó navegación por las
  cinco etapas, avance de ejercicios, descargas, escritorio, móvil y ausencia
  de errores de página.

### 3 de octubre de 2026 — WeLearn Kids: inglés en acción

- Rama `codex/kids-receso-20261003`, creada desde
  `32a244d93fb3b2a049616dd9fd488937090e101b` de `origin/main`. La primera
  entrega quedó integrada y publicada desde `main` en
  `e9f9e84cd0241b1bc70c8a81468dc7408dc816df`; no requiere migraciones,
  variables de entorno ni servicios externos nuevos.
- Se añadió el hub `/kids` y dos landings de intención independiente:
  `/kids/ingles-programacion-videojuegos` y `/kids/ingles-ajedrez`. Las tres
  páginas incluyen contenido extenso para familias, rutas de aprendizaje,
  resultados observables, requisitos, privacidad, preguntas frecuentes y CTA
  de WhatsApp gestionado por un adulto. No publican precios, horarios, cupos,
  testimonios ni credenciales no confirmadas.
- Kids aparece en la navegación principal en español e inglés. Las tres rutas
  tienen título, descripción, canonical, Open Graph, datos estructurados de
  `Service` y `BreadcrumbList`, enlazado interno y entradas de sitemap con
  imágenes propias optimizadas. El hub también declara el listado de las dos
  experiencias sin usar marcado de evento o de curso no verificable.
- Pasaron ESLint dirigido, TypeScript, catálogo protegido, guardianes de
  navegación y SEO, prebuild completo y build Turbopack de 2.599 páginas. La
  revisión local comprobó los tres heroes en escritorio, la landing de ajedrez
  a 390 × 844 px, imágenes y enlaces, sin errores ni advertencias de consola.
- El smoke público confirmó HTTP 200 para las tres rutas, sus imágenes y el
  sitemap. El estado de GitHub/Vercel continuaba mostrando una comprobación
  pendiente aunque producción ya servía las páginas nuevas.
- Una segunda auditoría de intención de búsqueda quedó documentada en
  `docs/SEO-KIDS-BUSQUEDA-2026-10-03.md`. Reorienta cada URL hacia una categoría
  que los padres sí buscan: clases de inglés, programación o ajedrez para
  niños; el cruce bilingüe se conserva como diferencial verificable. La
  implementación está en `9e32a028c3bd1db16092b8721c55d52d19dcef7f` y pasó
  los trabajos `baseline-and-types` y `production-build` de GitHub Actions.

### 1 de diciembre de 2026 — WeLearn Kids durante todo el año

- `/kids` presenta inglés general para niños de 8 a 12 años y dos opciones
  para practicar el idioma con programación de videojuegos y ajedrez.
  Cada actividad conserva su URL y enlaza con las clases de inglés general.
- Las tres páginas retiraron el aviso de receso de octubre. La portada
  explica el contenido de una clase, la sede en Bucaramanga y cómo consultar
  disponibilidad presencial u online, horarios, cupos y precios por WhatsApp.
- Las dos páginas comerciales de inglés enlazan a Kids. Se actualizaron el
  contenido estructurado y las fechas de modificación del sitemap, con las
  URLs canónicas y el acceso a rastreadores públicos verificados.
- Validación local: prebuild completo, TypeScript, ESLint dirigido y build.
  Chromium verificó la navegación, las imágenes y el destino de los enlaces
  de consulta a 320, 390 y 1280 px.
- Segunda revisión de Kids. La muestra de inglés general incorpora ejercicios de
  lectura, gramática y expresión. La de programación incluye un reto sobre una
  regla del videojuego. Los dos ejemplos muestran consignas en el HTML y
  permiten ver las soluciones sin JavaScript. El intento se corrige en la página.
- Ajedrez añade tres jugadas guiadas en inglés dentro de la página de clases,
  con tablero táctil y por teclado, pistas y corrección. El contenido explica
  la iniciación para 8 a 12 años, la sede y cómo consultar modalidad y precio.
  Matecraft sigue accesible para practicar mates, táctica y aperturas.

### 13 de octubre de 2026 — biblioteca de transcripciones de exámenes

- Rama `codex/exam-transcripts-production`, creada desde
  `48b834179c83b134dd2de94063f247cdd7ec1864` de `origin/main`. La entrega
  incorpora 57 PDF: IELTS 20, Goethe A1 7, Cambridge B2 First/FCE 10 y TOEFL
  20. Los documentos de IELTS, FCE y TOEFL usan interfaz editorial en español;
  Goethe usa alemán. El diálogo se conserva en el idioma del audio.
- El panel privado `/dashboard/admin/claves` resuelve cada PDF por examen y set
  desde un registro central, con acciones de apertura y descarga. El guardián
  de claves verifica cobertura, rutas únicas, firma PDF y tamaño mínimo.
- Validación previa a integración: 57/57 documentos, 451 páginas, primeras
  páginas con contenido, revisión visual representativa de las cuatro familias,
  TypeScript, catálogo de práctica, prebuild completo y build Turbopack de
  2.599 páginas aprobados. No requiere migraciones ni variables nuevas.
- La implementación funcional `78292f84306ede285c023a3337ec85e6409c3f83`
  quedó integrada en `main` mediante
  `82b84af0400e45f1513e517b52633f7c38ccad18` y la
  [PR #20](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/20). Pasaron
  `baseline-and-types`, `production-build`, Vercel y Vercel Preview Comments.
- El deployment de producción
  [`dpl_EA1V2ognpV2Zm9eihzNciEtZmZ5D`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/EA1V2ognpV2Zm9eihzNciEtZmZ5D)
  terminó en estado `READY` y asignó `www.idiomaswl.com`, `idiomaswl.com` e
  `idiomaswl.vercel.app`. El smoke posterior confirmó 57/57 rutas PDF con
  HTTP 200, `application/pdf` y firma `%PDF-`; el acceso sin sesión al panel
  conserva la redirección esperada a `/login`.
- Estado: `DESPLEGADO`. No se añadieron migraciones, variables de entorno ni
  servicios externos.

### 13 de octubre de 2026 — recursos descargables en práctica

- Rama `codex/practice-exam-resources`, creada desde
  `5040a820c9d775e87d5007c334d4ea85161a35e5` de `origin/main`. Añade 57 PDF de
  claves y criterios, correspondientes uno a uno con las 57 transcripciones ya
  publicadas: IELTS 20, Goethe A1 7, Cambridge B2 First/FCE 10 y TOEFL 20.
- Cada introducción de práctica presenta un bloque amplio y responsivo con las
  dos descargas del set. Goethe usa interfaz en alemán; los otros tres exámenes,
  en español. La vinculación procede de un único registro y no de rutas
  manuales dispersas.
- Los 57 documentos suman 368 páginas y 4.770 respuestas o criterios. Todas las
  páginas contienen texto extraíble; se verificaron firma, tamaño, idioma y
  render representativo de primera y última página de las cuatro familias.
- Validación local previa a integración: guardián de claves y recursos,
  catálogo de práctica, TypeScript y ESLint dirigido aprobados. No requiere
  migraciones, variables de entorno ni servicios externos nuevos.
- La implementación entró en `main` mediante la
  [PR #22](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/22), commit
  `49f760609cc90834e057d8a2ab22038e41f08787`. Pasaron
  `baseline-and-types`, `production-build`, Vercel y Vercel Preview Comments.
- Vercel publicó el deployment
  [`dpl_DN21ZJdAaiSFQfkf1kXyydZkbqnt`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/DN21ZJdAaiSFQfkf1kXyydZkbqnt)
  en estado `READY`, asignado a `www.idiomaswl.com`, `idiomaswl.com` e
  `idiomaswl.vercel.app`. El smoke posterior confirmó 57/57 claves y 57/57
  transcripciones con HTTP 200 y `application/pdf`; las 57 claves también
  conservaron firma `%PDF`. Las cuatro prácticas públicas devolvieron HTTP 200
  y enlazaron ambos recursos.
- Estado: `DESPLEGADO`. No se añadieron migraciones, variables de entorno ni
  servicios externos.

### 14 de octubre de 2026 — visibilidad de transcripciones y claves en práctica

- La corrección mueve el bloque de transcripción y `answer key` inmediatamente
  después del resumen de cada set, antes de listas de secciones, módulos o
  indicaciones. IELTS, FCE y TOEFL muestran la interfaz en español; Goethe la
  mantiene en alemán. El guardián de recursos ahora también falla si el bloque
  vuelve a quedar por debajo del contenido introductorio.
- La implementación entró en `main` mediante la
  [PR #24](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/24), commit
  `1ffe9e96d359b066dec36202e93077842a759f3d`. Pasaron
  `baseline-and-types`, `production-build`, Vercel y Vercel Preview Comments;
  el build local generó 2.599 páginas.
- Vercel publicó el deployment
  [`dpl_CveLzWZwqa1SW21n3t6tArkBBqFD`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/CveLzWZwqa1SW21n3t6tArkBBqFD)
  en estado `READY`, asignado a `www.idiomaswl.com`, `idiomaswl.com` e
  `idiomaswl.vercel.app`. El smoke posterior confirmó las cuatro páginas con
  HTTP 200, el bloque antes del contenido largo y 2/2 PDF por familia con
  HTTP 200, `application/pdf` y firma `%PDF`.
- Estado: `DESPLEGADO`. No se añadieron migraciones, variables de entorno ni
  servicios externos.

### 25 de octubre de 2026 — currículo completo de gramática inglesa B2–C2

- La rama `codex/english-b2-c2-complete-curriculum` amplía el piloto de 12 temas a
  90 lecciones: 30 B2, 30 C1 y 30 C2. Cada página está completamente en inglés e
  incluye explicación extensa, mapa visual con propósito, seis etapas de práctica
  y al menos 30 decisiones de aprendizaje.
- Cada tema enlaza tres recursos con el estilo editorial aprobado: guía completa,
  ejercicios y `answer key`. El lote contiene 270 PDF de 8 a 20 páginas, con texto
  extraíble y revisión visual representativa. Los audios permanecen fuera del
  alcance y no se anuncian en la interfaz ni en los datos estructurados.
- La implementación `c947fae7d7086643106883dcdfa2f614b1cb0f1d` y la promoción
  `981afa2b0d1b79f3feb1a283e183913a513beff8` entraron en `main`. Pasaron los
  guardianes de catálogo y SEO, TypeScript, el guardián específico de 90 temas y
  270 PDF, el build Next.js de 2.949 páginas, GitHub Actions y Vercel.
- El smoke posterior confirmó HTTP 200 en 90/90 rutas, tres referencias PDF por
  lección y 30 enlaces únicos en cada índice B2, C1 y C2 en
  `www.idiomaswl.com`. No se añadieron migraciones, variables de entorno ni
  servicios externos.
- Estado: `DESPLEGADO`.

### 25 de octubre de 2026 — currículo completo de gramática francesa B2–C2

- La rama `codex/french-b2-c2-complete-curriculum` incorpora 90 lecciones: 30
  B2, 30 C1 y 30 C2. Cada página usa interfaz y contenido en francés, explicación
  pedagógica extensa, mapa visual específico, seis etapas de práctica y al menos
  30 decisiones de aprendizaje.
- Cada tema enlaza una guía completa, un cahier d’exercices y un corrigé con el
  sistema editorial aprobado. El lote contiene 270 PDF de 8 a 20 páginas, texto
  extraíble y revisión visual representativa. Los audios permanecen aplazados y
  no se anuncian en la interfaz ni en los datos estructurados.
- La implementación `92a943b24d532dcc5c186d2297c2fd6c089f6f95`, la promoción
  `6b1923a53d5f17ab883e1d875e789068698f9ff0` y la revisión editorial
  `aabc9223ca07b13f4e30033d89ae732914c883e4` entraron en `main`. Pasaron el
  guardián específico de 90 temas y 270 PDF, TypeScript, el build Next.js de
  3.048 páginas, `baseline-and-types`, `production-build` y Vercel.
- El deployment de Vercel
  [`EStoG3v2am1tWXCSzWgetDvBE5Gu`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/EStoG3v2am1tWXCSzWgetDvBE5Gu)
  terminó correctamente. El smoke posterior confirmó HTTP 200 en 90/90 rutas,
  tres referencias PDF y un mapa visual por lección, 30 enlaces únicos en cada
  índice B2, C1 y C2 y la revisión francesa final servida por el dominio.
- No se añadieron migraciones, variables de entorno ni servicios externos.
  Estado: `DESPLEGADO`.

### 5 de noviembre de 2026 — inscripción por consignación y lectura del reglamento

- `main` incorpora la inscripción privada por consignación (`cf5f5010`), la
  mejora para números de WhatsApp colombianos (`0e3a91f1` y `8e5d3171`) y el
  rediseño del reglamento y del formulario (`b50a06f0`). El propósito del curso
  es opcional tanto en la interfaz como en la validación del servidor.
- La migración `20261105090000_manual_course_enrollment_invites.sql` creó la
  tabla privada para invitaciones y constancias de firma, con RLS habilitado.
- La invitación de la estudiante fue probada sin un segundo cobro. Una cuenta
  temporal verificó la firma, la huella del texto, el PDF guardado, el perfil,
  el enlace de activación y la entrega del correo con el PDF adjunto. La cuenta
  de prueba fue eliminada. La inscripción real aparece firmada, con cuenta
  creada y correo de acceso enviado.
- Pasaron `check:practica-catalog`, TypeScript, los tests de pagos de cursos y
  `npm run build -- --webpack`. El build local usó Webpack porque Turbopack no
  admite el enlace a `node_modules` del árbol de trabajo.
- Vercel publicó el commit `b50a06f0` mediante el deployment
  [`dpl_B628yczfE4X9PeQNcReiptZcf86s`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/dpl_B628yczfE4X9PeQNcReiptZcf86s)
  en estado `READY`. El smoke posterior confirmó HTTP 200 en `/reglamento`,
  la ruta privada de inscripción y `/reglamento/archivo`; el PDF sirve
  `application/pdf` y muestra el aviso «antes de firmar». La captura de
  producción confirmó la nueva presentación del reglamento.
- Estado: `DESPLEGADO`.

### 6 de noviembre de 2026 — improvisación B1 en Habla solo

- `main` incorpora cinco ejercicios progresivos de improvisación en inglés B1
  desde el commit `d9140fcae8289bd02ef11e511c5ed8cdd5385aa4`. Cada
  ejercicio presenta una pregunta central y seis palabras o expresiones con
  revelación temporizada. La interfaz cambia entre español e inglés sin reiniciar
  la ronda; la revisión de las seis pistas habilita el ejercicio siguiente.
- Pasaron `check:habla-release:b1` (20/20, cinco perfiles),
  `check:habla-acompanada`, `check:practica-catalog`, TypeScript y
  `npm run build -- --webpack`. En navegador se comprobaron el cambio de idioma,
  la pausa, seis revelaciones, el avance al segundo ejercicio y la vista móvil.
- Vercel publicó el deployment
  [`dpl_GmfNKSc7CJv578MEquwnrkML7gmT`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/GmfNKSc7CJv578MEquwnrkML7gmT)
  en estado `READY` desde `main`. El smoke posterior confirmó HTTP 200 en
  `/practica/ingles/b1/habla/solo/improvisa` y
  `/practica/ingles/b1/habla/solo`, con el enlace al ejercicio en la segunda ruta.
- Estado: `DESPLEGADO`. Las adaptaciones de este modelo a otros niveles quedan
  pendientes de contenido y validación específicos.

### 7 de noviembre de 2026 — Improvisa en los 8 idiomas y niveles A1–B1

- `main` incorpora el commit `78b12f15cbaf2837539f0c348541df9a9b1a186a`:
  20 rondas en cada una de las 24 combinaciones de idioma y nivel, 480 en total.
  Cada ronda tiene una pregunta distinta y seis pistas tomadas del vocabulario
  publicado de su nivel. A1, A2 y B1 cambian el tiempo, el tipo de pregunta y
  la cantidad de cambios de categoría. Los cinco retos B1 originales de inglés
  se conservaron. El progreso se guarda por idioma y nivel en el navegador.
- Pasaron el guardián específico de 480 rondas y seis pistas únicas,
  `check:practica-catalog`, `check:habla-release:b1` (20/20, cinco perfiles),
  `check:habla-acompanada`, ESLint, TypeScript y
  `npm run build -- --webpack` (3.712 páginas). En navegador se verificaron
  cambio de idioma, seis revelaciones, avance, persistencia al recargar y vista
  móvil sin desbordamiento.
- Vercel publicó el deployment
  [`dpl_DBFRrwoq94sa7H8RCRSevKoWtTFi`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/DBFRrwoq94sa7H8RCRSevKoWtTFi)
  en estado `READY`, construido desde `main` y ese commit. El smoke posterior
  confirmó HTTP 200 en 24/24 rutas de Improvisa y enlaces desde 24/24 páginas
  de Speaking. No se añadieron migraciones ni variables de entorno.
- Estado: `DESPLEGADO`.

### 7 de noviembre de 2026 — 20 preguntas de Habla solo por nivel hasta C2

- `main` incorpora el commit `76991de0`: 20 tarjetas por pregunta para cada una de
  las 48 combinaciones de 8 idiomas y 6 niveles (A1–C2), 960 rondas en total.
  Cada ronda contiene seis palabras o expresiones. Las tarjetas sustituyen la
  experiencia antigua de frases en Habla solo; los diez accesos a roleplay y los
  200 escenarios de Habla acompañada se conservan. Inglés, francés, alemán,
  italiano y portugués muestran el ejercicio en el idioma de práctica; ruso,
  japonés y coreano ofrecen además el selector de español.
- Después de actualizar con `origin/main`, pasaron `check:practica-catalog`,
  TypeScript y `npm run build -- --webpack` (3.774 páginas). También pasaron el
  guardián de 960 rondas y seis pistas distintas, ESLint y
  `check:habla-acompanada`. En navegador se verificaron la tarjeta 20, el cambio
  de idioma y la vista móvil.
- Vercel publicó el deployment
  [`dpl_EUuziQTdDzUMN22Eto1RavgAJ35W`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/EUuziQTdDzUMN22Eto1RavgAJ35W)
  en estado `READY`, construido desde ese commit de `main` y asignado a
  `www.idiomaswl.com`. El smoke público confirmó 48/48 listas con tarjeta 20,
  24/24 enlaces desde niveles B2–C2 y 32/32 entradas o retos adicionales.
- Estado: `DESPLEGADO`.

### 9 de noviembre de 2026 — lectura de la orden y nombres independientes en la inscripción

- `main` incorporó el commit `7f4fa0e1`, originado en la rama `codex/course-enrollment-friction-20261109`. Reorganiza `/inscripcion` para móvil: importe y desglose visibles, acción de pago antes del reglamento y apartados aceptados consultables por separado. Oculta allí el botón flotante de WhatsApp porque la orden tiene su propio enlace de ayuda.
- La inscripción por Wompi y por consignación acepta nombres distintos para estudiante, pagador y firmante. Se mantienen la identificación de cada persona, la confirmación de mayoría de edad y la aceptación del reglamento. El texto actualizado se guarda con la versión `course-20261109-v5`; las órdenes con `v4` conservan su copia aceptada y pueden completar el pago.
- Pasaron 12 pruebas de precios y pagos, `check:practica-catalog`, TypeScript, ESLint de los archivos modificados y `npm run build -- --webpack` (3.774 rutas). En navegador se comprobó la orden a 390 px, la apertura de los apartados y ausencia de desbordamiento horizontal con una respuesta de API simulada.
- La migración `20261109202857_allow_course_terms_v5.sql` quedó aplicada en Supabase: la función de creación de órdenes admite `v4` y `v5` y rechaza versiones desconocidas. Pasó la prueba de base de datos con PGlite; la definición de producción se verificó después de aplicarla.
- Vercel publicó `7f4fa0e1` en producción mediante `dpl_GLqTbnbNU5TKV3SGF17cJvMyf9o2` (estado `READY`), asignado a `www.idiomaswl.com`. El smoke público confirmó HTTP 200 en `/precios`, `/reglamento`, `/inscripcion` y el PDF del reglamento; el texto y el PDF muestran `course-20261109-v5`.
- La revisión urgente posterior confirmó cuatro respuestas 400 de la versión anterior del formulario y ninguna orden real `v5` antes de las pruebas. Con nombres distintos para estudiante, pagador y firmante se creó una orden de prueba `v5` y se abrió el checkout de producción de Wompi con el importe correcto y métodos disponibles, tanto en Chromium como en WebKit móvil; no se hizo un cargo. El commit `c7b8edbd` da una instrucción explícita para recargar cuando una pestaña vieja envía `v4` y explica los conflictos de orden pendiente. Pasaron las pruebas de pagos, `check:practica-catalog`, TypeScript y el build completo de 3.774 rutas. Vercel publicó `dpl_Gb5yLduDfqZHvw9gtPo8QN3Enjuz` (`READY`) desde `main` en `www.idiomaswl.com`; el smoke público confirmó HTTP 200 en las páginas de precios, reglamento e inscripción y HTTP 409 con `terms_updated` para el formulario antiguo.
- Estado: `DESPLEGADO`.

### 9 de noviembre de 2026 — preguntas concretas y auditoría de Improvisa

- `main` incorporó `d445eb9e` para sustituir preguntas genéricas por situaciones
  concretas en los 960 ejercicios de 8 idiomas × 6 niveles × 20 rondas. El
  deployment [`dpl_39Tx5yGFBbm7F1z1oEyf1CNa475v`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/dpl_39Tx5yGFBbm7F1z1oEyf1CNa475v)
  quedó `READY` y se comprobó públicamente la primera pregunta de inglés B2.
- La revisión editorial posterior entró en `main` mediante `bbff6b56`:
  20 preguntas A1 redactadas para cada idioma, en vez de plantillas que producían
  combinaciones poco naturales; cinco escenarios originales B1 de inglés más
  concretos; y `check:improvisa-catalog` integrado al prebuild. El guardián
  exige 20 preguntas distintas y seis pistas por ronda, además de 20 versiones
  de apoyo en español para cada nivel de ruso, japonés y coreano.
- Pasaron `check:practica-catalog`, `check:improvisa-catalog`, ESLint,
  TypeScript y el build local completo sobre `origin/main` actualizado. El
  deployment [`dpl_9eK7An5kPxYqBkdRVhEFitvZvPen`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/dpl_9eK7An5kPxYqBkdRVhEFitvZvPen)
  quedó `READY` y asignado a `www.idiomaswl.com`. El smoke público confirmó
  HTTP 200 y 20 tarjetas enlazadas en 48/48 listas; se verificaron preguntas
  A1, B1, B2 y C2, incluido el cambio entre español y ruso en navegador local.
- Estado: `DESPLEGADO`.

### 10 de noviembre de 2026 — cierre editorial y recursos de gramática inglesa A1

- `main` incorporó `0914f0c3115e1bed5bd4eb053d35a7b3beb99bdb` y el commit de
  promoción `98352b31f93804dfc7513d8e814425efe2ed302d`. Inglés A1 quedó con
  33 temas, 1.196 interacciones progresivas y seis etapas de práctica por
  lección. Las 27 rutas históricas conservaron sus slugs y canonicales; se
  añadieron seis temas sin sustituir ni redirigir URLs existentes.
- Cada tema publica tres recursos PDF —guía, cuaderno de ejercicios y
  solucionario— para un total de 99 archivos. La biblioteca también conserva
  tres pistas de audio por tema, 99 en total, y las páginas muestran mapa
  visual, tablas, explicación extensa, práctica y navegación contextual.
- Pasaron el guardián de gramática inglesa con assets, la protección SEO de
  colecciones, el catálogo de 465 temas, TypeScript y el build optimizado de
  Next.js 16.4.3 con 3.786 páginas estáticas. El smoke público confirmó HTTP
  200 en 33/33 lecciones, tres enlaces PDF y canonical correcto en 33/33, y
  HTTP 200 en 99/99 pistas de audio.
- Vercel publicó el deployment
  [`dpl_BkT8x4VXkzpic2G3sNegnQE1gqeU`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/BkT8x4VXkzpic2G3sNegnQE1gqeU)
  en estado `READY`, registrado por GitHub como ambiente `Production` y
  asignado a `https://www.idiomaswl.com`.
- Estado: `DESPLEGADO`.

### 14 de noviembre de 2026 — Reading B2–C2, 480 lecturas

- David Duarte, CEO de WeLearn, aprobó las 480 lecturas y confirmó que revisó lengua, preguntas, cultura, autoría, pedagogía y nivel CEFR. Figura como revisor en cada ficha; no hubo un segundo revisor humano de progresión. El acta y la excepción constan en `docs/reading-advanced-release-2026-11-14.md`.
- `main` incorporó el contenido, las rutas, el panel privado de producciones escritas y la revisión automática con Gemini. El commit final de contenido es `76376d0bf8ea3539a0d89ea1e17f7b97a487079b`. Las 255 consignas que pedían extensiones incompatibles con el contador se corrigieron mecánicamente y el prebuild comprueba esos límites.
- La migración `20261114145428_reading_writing_submissions.sql` se aplicó al proyecto Supabase de WeLearn. Se comprobó RLS, lectura propia para estudiantes con sesión y escritura solo desde la ruta de servidor. La API pública devuelve HTTP 401 a una entrega anónima válida; el panel privado redirige a `/login` sin sesión. Queda sin probar una entrega con estudiante real y la vista del administrador autenticado.
- Pasaron `check:practica-catalog`, `check:reading-content` (721 fichas), `check:reading-advanced-scale` (24/24 grupos de 20), `test:reading` (14/14), `test:writing-feedback` (10/10), TypeScript y el build local completo de 5.367 rutas. El deployment [`dpl_6ZrkmFcenzTbnTWCRdgSYfx69cGq`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/6ZrkmFcenzTbnTWCRdgSYfx69cGq) quedó `READY` desde `main` y asignado a `www.idiomaswl.com`.
- El smoke público confirmó 24/24 catálogos con 20 tarjetas, una lectura HTTP 200 por combinación, 480 URL distintas en el sitemap y las cifras corregidas en las consignas de inglés C2, japonés B2 y coreano B2. La revisión automática devolvió comentarios B2 y C2 en producción antes del último cambio mecánico de consignas; ese código no cambió.
- Estado: `DESPLEGADO`.

### 16 de noviembre de 2026 — navegación y sistema visual de Práctica y Reading

- `main` incorporó `496317e3cd450a57eef6e4e6f9caf21d12ea3cf7`. Las rutas inglesas de Reading heredan ahora el layout del sitio y su menú principal; las portadas avanzadas comparten el sistema de tarjetas de destrezas de los niveles iniciales. El selector de las 20 lecturas se pliega en móvil y el catálogo deja de anunciar lecturas «planeadas». El análisis de causas y los controles preventivos están en `docs/auditoria-visual-practica-reading-2026-11-16.md`.
- Pasaron `check:site-navigation`, `check:practica-catalog` (485 temas protegidos), `check:writing-workplace-release` (480 casos), TypeScript, ESLint de componentes modificados y el build local completo de 5.367 páginas. En navegador se revisaron escritorio (1440 × 900) y móvil (390 × 844), incluida la apertura del selector.
- Vercel publicó [`dpl_Fv8KjbFwkKDZnaJbx8QjS7vEXKPi`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/Fv8KjbFwkKDZnaJbx8QjS7vEXKPi) en estado `READY`, construido desde ese commit de `main` y asignado a `www.idiomaswl.com`. El smoke público confirmó HTTP 200 y menú en 24/24 portadas B2–C2 y 24/24 catálogos de Reading, con 20 enlaces de lectura en cada catálogo. También confirmó HTTP 200 y menú en `/en/practice/german/b2/reading/die-bibliothek-der-dinge`, y las cuatro destrezas enlazadas desde `/practica/aleman/b2`.
- Estado: `DESPLEGADO`.

### 19 de noviembre de 2026 — revisión de claridad en Writing laboral B2–C2

- En `codex/writing-workplace-clarity-20261119` se preparó el preview de tres
  casos ingleses B2 y consignas de las tres notas en inglés. Tras la aprobación
  del propietario se revisaron los 24 bancos: ocho idiomas × B2–C2, 480 casos
  y 1.920 preguntas. La clave como única opción más larga bajó de 1.563/1.920
  (81,4 %) a 605/1.920 (31,5 %); las tres casillas de análisis se reescribieron
  de forma natural en cada idioma estudiado. El criterio y los datos están en
  `docs/writing-workplace-clarity-review-2026-11-19.md`.
- El auditor de longitud quedó incorporado a `prebuild` como guardián por banco.
  Pasaron el auditor en 24/24 bancos, el harness de 480 casos, 13 pruebas y los
  validadores de los ocho idiomas, el catálogo protegido (485 temas), TypeScript
  y todo `prebuild`. Se preservaron claves, referencias y estructura. El build
  local con Next.js 16.4.3 y Webpack se detuvo durante la compilación por falta
  de espacio libre en este portátil. El intento local con Turbopack compiló en
  108 segundos, pero se detuvo durante TypeScript al quedar 259 MB libres.
- Vercel construyó el preview `dpl_5SoNnbaHLeozwDqK3biDo1Z6fn6n` desde
  `1c35945c` con Next.js 16.4.3. Compilación, TypeScript y generación de rutas
  completadas; estado `READY`. El smoke autenticado del preview devolvió 200 en
  24/24 rutas de `/practica/<idioma>/<nivel>/escritura`.
- `main` incorporó el commit de contenido `1c35945cce405b6e40ee3b8d3cbe304f1436d616`
  por fast forward. El workflow [Content integrity](https://github.com/idiomaswlduartekorzh/idiomaswl/actions/runs/44544241970)
  terminó con `baseline-and-types` y `production-build` en verde.
- Vercel publicó [`dpl_MiwhNRaxenTv5CujKLMzgwYzfHz5`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/MiwhNRaxenTv5CujKLMzgwYzfHz5)
  desde `main` y el commit `1c35945c`, en estado `READY` y asignado a
  `www.idiomaswl.com`. El smoke público confirmó HTTP 200 en las 24/24 rutas
  B2–C2 de Writing. En navegador se comprobó el flujo correo → documento →
  análisis y las nuevas casillas en inglés B2 y japonés C2, sin texto en español
  dentro de los ejercicios.
- Estado: `DESPLEGADO`. Este asiento de release solo modifica documentación;
  el contenido publicado corresponde al commit de contenido citado arriba.

### 3 de diciembre de 2026 — Preposiciones de lugar en inglés A1

- La lección tiene un H1 bilingüe, una tabla inicial con ocho preposiciones y
  acceso directo a los ejercicios. Las preguntas cerradas incluyen pistas sobre
  la ubicación y la explicación distingue `at school`, `at the school` e
  `in the school`.
- El repositorio de trabajo incorporó `e359518b63baf4cfae8836872a98821dc3859038`
  y `a8cf0f5d83c4638506f2f2ed366b3f668242283d`. La copia pública integró
  el contenido con el [PR #6](https://github.com/welearninstitute-cloud/idiomaswl/pull/6)
  y el ajuste de ancho móvil con el [PR #7](https://github.com/welearninstitute-cloud/idiomaswl/pull/7)
  en `main@f144003f1c59b65941645b5960b5225caef4ad68`.
- Pasaron el catálogo de práctica, TypeScript, ESLint de los archivos editados
  y las comprobaciones de la tabla y los ejercicios. Los dos builds completos
  generaron 6.455 páginas.
- Vercel publicó ese `main` en el [deployment de idiomaswl](https://vercel.com/idiomaswl/idiomaswl/CHfU6NsiyKzQ6yQoPHhf8D2UYQp8).
  La [URL original](https://www.idiomaswl.com/practica/ingles/a1/gramatica/prepositions-place)
  respondió HTTP 200 directo y conservó su canónica. En producción se verificaron
  el H1, el mapa visual, el avance del primer ejercicio al segundo y las ocho
  filas bilingües sin desbordamiento horizontal a 390 px.
- Estado `DESPLEGADO`.

### 4 de diciembre de 2026 — ficha privada Noruego A1

- El volumen completo de Noruego A1 cerró su revisión interna: 24 unidades, 302 páginas de estudiante, 113 de guía, 414 páginas de contenido distinto y 1.060 tareas ancladas. Los 49 audios son guiones de lectura docente, sin MP3 ni QR. El acta y el manifiesto están en `book_noruego_a1` del workspace editorial.
- Se cargaron seis archivos a la carpeta privada «WeLearn · Libros (uso interno)» y se verificaron tamaño, carpeta y permisos individuales de las tres cuentas del equipo. La tarjeta propuesta para Admin → Libros usa la portada renderizada del PDF del estudiante y estado «En revisión editorial».
- Rama de preparación: `codex/admin-noruego-a1-revision-20261204`, creada desde `origin/main@0812b29d1`. Pasaron `check:practica-catalog` (486 temas), TypeScript y `git diff --check`. El primer build completo con webpack agotó el heap de Node de 4 GiB; el reintento con 8 GiB compiló, pasó TypeScript y generó las 6.455 páginas. La versión de Next.js del repositorio mostró un aviso de seguridad y detuvo una ejecución al final; la repetición exigida por el propio build terminó con código 0. Se recomienda actualizar Next.js en una tarea aparte.
- Estado: `PREPARADO EN RAMA`; no se declara desplegado hasta contar con integración en `main`, deployment verificado y acceso comprobado en el panel privado.
