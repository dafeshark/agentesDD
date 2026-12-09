# CLAUDE.md

## Descripción del proyecto

Plataforma de aprendizaje en línea similar a Coursera. Permite a instructores publicar cursos y a estudiantes inscribirse, ver lecciones en video, completar evaluaciones y obtener certificados.

## Objetivos

- Catálogo de cursos con búsqueda, filtros (categoría, nivel, idioma, precio) y valoraciones.
- Páginas de curso con syllabus, instructor, reseñas y botón de inscripción.
- Reproductor de video con seguimiento de progreso por lección.
- Cuestionarios y tareas con calificación automática o manual.
- Certificados descargables al completar un curso.
- Paneles: estudiante (mis cursos, progreso) e instructor (crear/editar cursos, estadísticas).
- Autenticación y roles: estudiante, instructor, administrador.
- Pagos o inscripción gratuita (fase posterior).

## Stack sugerido (ajustar si se decide otro)

- Frontend: Next.js (React) + TypeScript + Tailwind CSS
- Backend: API Routes de Next.js o Node.js (Express/NestJS)
- Base de datos: PostgreSQL con Prisma
- Autenticación: NextAuth / Auth.js
- Almacenamiento de video: servicio externo (S3, Cloudflare Stream o Mux)
- Pagos: Stripe

## Modelo de datos principal

User, Course, Module, Lesson, Enrollment, Progress, Quiz, Question, Submission, Review, Certificate, Category.

## Estructura recomendada

```
/src
  /app            # rutas y páginas
  /components     # componentes UI reutilizables
  /lib            # utilidades, cliente DB, auth
  /server         # lógica de negocio y servicios
/prisma           # esquema y migraciones
/public           # assets estáticos
```

## Convenciones

- Idioma de la interfaz: español (preparar i18n para otros idiomas).
- Código, variables y commits en inglés; comentarios y documentación pueden ser en español.
- TypeScript estricto; evitar `any`.
- Componentes funcionales con hooks; nombres en PascalCase, archivos de utilidades en camelCase.
- Validar toda entrada del usuario en el servidor (p. ej. con Zod).
- Diseño responsivo y accesible (WCAG AA): etiquetas, contraste, navegación por teclado.
- Commits pequeños y descriptivos (estilo Conventional Commits).

## Comandos (actualizar cuando exista el proyecto)

```
npm install        # instalar dependencias
npm run dev        # servidor de desarrollo
npm run build      # build de producción
npm run lint       # linting
npm test           # pruebas (vitest)
npm run db:migrate # migraciones (prisma migrate dev; SQLite, copiar .env.example a .env)
npm run db:seed    # datos de ejemplo (prisma/seed.ts vía tsx)
```

## Reglas para Claude

- Construir primero un MVP: auth, catálogo, página de curso, inscripción y reproductor con progreso.
- No agregar dependencias grandes sin justificarlo.
- No commitear secretos ni archivos `.env`; documentar variables en `.env.example`.
- Escribir pruebas para la lógica de negocio crítica (inscripción, progreso, calificación).
- Preguntar antes de decisiones que cambien la arquitectura o el stack.
