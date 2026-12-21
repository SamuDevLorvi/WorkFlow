import Tasks from "../../components/Tasks/Tasks";
import { taskList } from "../../data/taskList";

function BolsaTrabajoPage() {
     return (
          <section>
               <h1 className="mb-4 text-2xl font-semibold">Bolsa de trabajo</h1>
               <div className="flex flex-col gap-2">
                    {taskList.map((task) => (
                         <div key={task.title}>
                              <Tasks task={task} />
                         </div>
                    ))}
               </div>
          </section>
     );
}

export default BolsaTrabajoPage;
