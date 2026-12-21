import { useState } from "react";

const statusStyles = {
     Pendiente: "bg-primary-soft text-primary",
     "En curso": "bg-green-100 text-success",
     Pausada: "bg-orange-100 text-warning",
     Finalizada: "bg-gray-100 text-muted",
};

function Tasks({ task }) {
     const [isMenuOpen, setIsMenuOpen] = useState(false);

     return (
          <div className="relative flex items-center gap-4 rounded-lg border border-border bg-surface px-4 py-3">
               <p className="flex-1 font-medium">{task.title}</p>
               <p
                    className={`rounded-full px-2.5 py-0.5 text-sm font-medium ${statusStyles[task.status]}`}
               >
                    {task.status}
               </p>
               <p
                    className={`w-36 text-sm ${task.worker ? "" : "italic text-muted"}`}
               >
                    {task.worker ? task.worker : "Sin asignar"}
               </p>
               <p className="w-24 text-sm text-muted">{task.dueDate}</p>
               <button
                    type="button"
                    aria-label="Opciones"
                    aria-expanded={isMenuOpen}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="p-2 rounded-md text-muted hover:bg-gray-200"
               >
                    ⋮
               </button>

               {isMenuOpen && (
                    <div className="absolute right-4 top-full z-10 mt-1 flex w-48 flex-col rounded-md border border-border bg-surface py-1 shadow-md">
                         <button
                              type="button"
                              className="px-4 py-2 text-left text-sm hover:bg-gray-100"
                         >
                              Asignar trabajador
                         </button>
                         <button
                              type="button"
                              className="px-4 py-2 text-left text-sm text-danger hover:bg-gray-100"
                         >
                              Eliminar tarea
                         </button>
                    </div>
               )}
          </div>
     );
}

export default Tasks;
