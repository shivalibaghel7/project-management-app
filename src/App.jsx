
import { useState } from "react";
import MainBody from "./components/mainBody";
import StartMainBody from "./components/startMainBody";
import Details from "./components/details";
import Modal from "./components/Modal";

function App() {
  const [initialData, setInitialData] = useState({
    title: '',
    description: '',
    dueDate: '',
    subtasks: []
  })
  const [savedProjects, setSavedProjects] = useState([]);
  const [selectedItem, setSelectedItem] = useState({});
  const [selectedItemIndex, setSelectedItemIndex] = useState();
  
  const [modalOpen, setModalOpen] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const handleDataChange = (str, value) => {
    setInitialData(prev => ({ ...prev, [str]: value }))
  }

  const handleOnSubmitForm = (e) => {
    e.preventDefault();
    if (initialData.title.trim()=== ''||initialData.description.trim()=== ''|| initialData.dueDate.trim()=== '' ) setModalOpen(true);
    
    else {setSavedProjects(prev => ([...prev, {...initialData }]));
    setInitialData({
      title: '',
      description: '',
      dueDate: '',
      subtasks: []
    });}
  }

  const handleListClick = (item, index) => {
    setShowDetails(true);
    setSelectedItem(item);
    setSelectedItemIndex(index)
  };

  const [openMainBody, setOpenMainBody] = useState(false);

  const handleClickNewProject = () => {
    setOpenMainBody(true);
    setShowDetails(false);
  }

  const handleCancelNewProject = () => {
    setOpenMainBody(false);
    setShowDetails(false);
  }

  const handleProjectDelete = () => {
    setSavedProjects(p => p.filter((_, index) => index !== selectedItemIndex));
    setSelectedItem({});
    setOpenMainBody(false);
    setShowDetails(false);
  }

  const handleAddTask = (e, task, setTask) => {
    e.preventDefault();
    if (task !== '') 
      setSavedProjects(prev => prev.map((p, index)=> index === selectedItemIndex? {...p, subtasks: [...p.subtasks, task]} : p) )
    setTask('');
  }

  const handleTaskClear = (i) => {
    setSavedProjects(prev => prev.map((p, index)=> index === selectedItemIndex? {...p, subtasks: p.subtasks.filter((_, ind) => ind !== i )}: p))
  }

  return (
    <>
    {modalOpen && <Modal setModalOpen={setModalOpen} modalOpen={modalOpen}>
      <p>Looks like a field entry is missing! </p>
      </Modal>}
      <aside>
        <h2><strong>YOUR PROJECTS</strong></h2>
        <button onClick={handleClickNewProject}> + Add Project </button>
        {savedProjects.length > 0 &&
          (<ul>
            {savedProjects.map((item, index) =>
              <li key={index} onClick={() => handleListClick(item, index)}>{item.title}</li>
            )}
          </ul>)}
      </aside>

      {showDetails && selectedItem &&
        <Details
        handleAddTask = {handleAddTask}
        handleTaskClear = {handleTaskClear}
        handleProjectDelete = {handleProjectDelete}
        selectedItem={selectedItem} 
        setSelectedItem={setSelectedItem}
        selectedItemIndex={selectedItemIndex} handleClickNewProject={handleClickNewProject} savedProjects={savedProjects} setSavedProjects={setSavedProjects} />
      }

      {openMainBody && !showDetails &&
        <MainBody handleDataChange={handleDataChange} handleOnSubmitForm={handleOnSubmitForm} initialData={initialData} onClick={handleCancelNewProject} />
      }

      {!openMainBody && !showDetails &&
        <StartMainBody onClick={handleClickNewProject} />
      }
    </>
  );
}

export default App;
