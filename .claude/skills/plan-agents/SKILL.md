---
name: plan-agents
description: Planifica un trabajo dividiéndolo en partes independientes y asigna cada parte a un agente distinto. Úsala cuando el usuario pida planificar, repartir o delegar una funcionalidad o tarea grande entre varios agentes.
---

# Planificación multi-agente

Divide el trabajo solicitado en partes y asigna cada parte a un agente diferente. Contexto del proyecto: ver `CLAUDE.md` (plataforma de cursos tipo Coursera).

## Pasos

1. **Entender el objetivo.** Lee `CLAUDE.md` y el código existente relevante. Si el pedido es ambiguo en algo que cambie el reparto, pregunta antes de planificar.
2. **Descomponer.** Divide el trabajo en partes con límites claros (por capa o dominio: base de datos, API, UI, autenticación, pruebas, documentación). Cada parte debe:
   - tener un resultado verificable,
   - tocar archivos distintos a los de las otras partes para evitar conflictos,
   - poder describirse en un brief autocontenido.
3. **Mapear dependencias.** Indica qué partes deben ir primero (p. ej. esquema de datos antes de la API) y cuáles pueden correr en paralelo.
4. **Asignar un agente por parte.** Elige el tipo de agente adecuado:
   - `Explore`: búsquedas de solo lectura en el código.
   - `Plan`: diseño de arquitectura de una parte compleja.
   - `general-purpose` / `claude`: implementación.
   - `fork`: cuando la parte necesita todo el contexto de la conversación.
5. **Presentar el plan** al usuario con el formato de abajo y esperar su aprobación antes de lanzar agentes.
6. **Ejecutar tras la aprobación.** Lanza en un solo mensaje los agentes independientes (en paralelo); los dependientes, después de que terminen sus prerrequisitos. Si hay riesgo de conflicto de archivos, usa `isolation: "worktree"`.
7. **Integrar y verificar.** Revisa los resultados de cada agente, resuelve inconsistencias entre partes, ejecuta lint/pruebas y resume al usuario qué se hizo y qué falta.

## Formato del plan

```
## Objetivo
<una frase>

## Partes
| # | Parte | Agente | Archivos/áreas | Depende de | Entregable |
|---|-------|--------|----------------|------------|------------|
| 1 | ...   | ...    | ...            | -          | ...        |

## Orden de ejecución
- Fase 1 (paralelo): #1, #2
- Fase 2: #3 (requiere #1)

## Riesgos
- <conflictos, supuestos, decisiones pendientes>
```

## Brief para cada agente

Cada prompt de agente debe incluir: objetivo de su parte, archivos que puede tocar y que NO debe tocar, convenciones relevantes de `CLAUDE.md`, contratos con otras partes (nombres de tipos, endpoints, esquema) y cómo comprobar que terminó bien.

## Reglas

- Una parte, un agente; no repartas una misma parte entre varios.
- No crees más agentes de los necesarios: si una tarea son pocos pasos, hazla directamente.
- Define primero los contratos compartidos (esquema, tipos, rutas) para que los agentes en paralelo no diverjan.
- No lances agentes sin aprobación del plan.
