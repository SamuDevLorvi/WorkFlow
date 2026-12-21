# WorkFlow

Aplicación web para organizar el trabajo de una empresa: las tareas se reúnen en una bolsa de trabajo, se asignan a los trabajadores con un tiempo estimado y cada trabajador gestiona el estado de las suyas desde su propia vista.

Proyecto 2 del curso de frontend: una app en React que consume APIs externas.

## Objetivo

Sustituir los Excel semanales y las llamadas de teléfono con las que muchos encargados reparten el trabajo. Con WorkFlow las tareas se crean, se asignan y se mueven en cualquier momento, y cada trabajador ve al instante qué tiene que hacer y cuándo.

## Vistas

| Vista | Para quién | Qué permite |
|---|---|---|
| Bolsa de trabajo | Gestor | Ver todas las tareas, filtrarlas y ordenarlas, crear tareas nuevas, asignarlas y eliminarlas |
| Tablero de técnicos | Gestor | Ver a cada trabajador en una fila y colocar sus tareas en una escala horaria arrastrándolas |
| Vista de trabajador | Trabajador | Ver su trabajo del día dividido por horas y cambiar el estado de cada tarea |

Una tarea puede estar en **Pendiente**, **En curso**, **Pausada** o **Finalizada**. La asignación es un campo aparte: una tarea puede estar asignada a un trabajador o sin asignar, sea cual sea su estado.

## APIs externas

Las dos son públicas, gratuitas y no necesitan clave.

- **[Nager.Date](https://date.nager.at)** (festivos): `GET /api/v3/PublicHolidays/{año}/ES`. Se usan los festivos nacionales y los de la comunidad configurada (por defecto la Región de Murcia, `ES-MC`) para marcarlos en el tablero y en la vista del trabajador, y para avisar si la fecha límite de una tarea cae en festivo.
- **[DiceBear](https://www.dicebear.com)** (avatares): `/{estilo}/svg?seed={id}`. Genera un avatar para cada trabajador a partir de su id, de modo que siempre es el mismo. Si no carga, se muestran sus iniciales.

Si alguna de las dos falla, la app sigue funcionando sin esos datos.

## Tecnologías

- **React 19** y **Vite**
- **TanStack Query**: consultas a las APIs y a los datos, con estados de carga, error y caché
- **Zustand**: estado global de la interfaz
- **dnd-kit**: arrastrar y soltar tareas en el tablero
- **date-fns**: cálculo y formato de fechas y horas
- **localStorage**: persistencia de tareas, trabajadores y proyectos
- **oxlint**: linter

## Puesta en marcha

Requisitos: Node.js 20 o superior.

```bash
git clone https://github.com/SamuDevLorvi/WorkFlow.git
cd WorkFlow
npm install
cp .env.example .env
npm run dev
```

La app se abre en `http://localhost:5173`.

### Variables de entorno

Se definen en `.env` (no se sube al repositorio). En `.env.example` están los valores por defecto:

| Variable | Descripción | Valor por defecto |
|---|---|---|
| `VITE_HOLIDAYS_API_URL` | URL base de Nager.Date | `https://date.nager.at/api/v3` |
| `VITE_HOLIDAYS_COUNTRY` | País de los festivos | `ES` |
| `VITE_HOLIDAYS_REGION` | Comunidad autónoma de los festivos | `ES-MC` |
| `VITE_AVATAR_API_URL` | URL base de DiceBear | `https://api.dicebear.com/11.x` |
| `VITE_AVATAR_STYLE` | Estilo de los avatares | `avataaars` |

### Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Arranca el servidor de desarrollo |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve en local la versión de producción |
| `npm run lint` | Revisa el código con oxlint |

## Estructura del proyecto

```
src/
├── pages/
│   └── BolsaTrabajo/    # Vista de la bolsa de trabajo
├── App.jsx              # Cabecera y vista principal
├── App.css
├── index.css            # Estilos globales y variables de color
└── main.jsx             # Punto de entrada
```

## Flujo de trabajo

El proyecto se organiza con historias de usuario en un [tablero de Trello](https://trello.com/b/aXYLiDDe/workflow) con las columnas Backlog, To Do, Doing, Review y Done. Cada historia tiene su motivación y su *Definition of Done*.

Cada historia se desarrolla en su propia rama, se revisa en una Pull Request y se fusiona en `main` cuando cumple su Definition of Done.

## Despliegue

Pensado para desplegarse en [Vercel](https://vercel.com): se importa el repositorio, Vercel detecta Vite y usa `npm run build`. Hay que añadir las variables de entorno en la configuración del proyecto.

## Autor

Samuel Lorente Vicente · [GitHub](https://github.com/SamuDevLorvi)
