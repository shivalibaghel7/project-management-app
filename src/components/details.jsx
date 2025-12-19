import { useState } from "react";

const Details = ({ selectedItemIndex, savedProjects, setSavedProjects,handleProjectDelete, handleTaskClear, handleAddTask }) => {
  const { title, description, dueDate, subtasks } = savedProjects[selectedItemIndex];
  const [task, setTask] = useState('');
  console.log("200", title, description, subtasks);

  return (
    <div className="main-body-style">
      <button onClick={() => handleProjectDelete(selectedItemIndex)}>Delete</button>
      <h2><strong>{title}</strong></h2>
      <p>{dueDate}</p>
      <br />
      <br />
      <p>{description}</p>
      <br />
      <br />
      <br />
      <br />
      <form onSubmit={(e)=> handleAddTask(e, task, setTask)}>
        <h2><strong>Tasks</strong></h2>
        <span>
          <input value={task} onChange={(e) => setTask(e.target.value)} type="text" />
          <button>Add Task</button>
          </span>
      </form>
      { subtasks.length > 0 ?
        <ul> 
          {subtasks.map((i, index) =>
        (<li key={index} >
          {i}
          <button onClick={() => handleTaskClear(index)}>Clear</button>
        </li>
        )
        )}
        </ul>
     : 
     <p> No tasks to diplay</p> }
    </div>
  )
}

export default Details;


