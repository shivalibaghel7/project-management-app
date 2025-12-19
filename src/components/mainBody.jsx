import { useRef } from 'react';
import '../index.css';
const MainBody = ({  initialData, handleDataChange, handleOnSubmitForm, ...props }) => {

  // Can use refs instead as you just want to read values
  // const title = useRef();
  // const description = useRef();
  // const dueDate = useRef();

  return (
    <form className="main-body-style" onSubmit={handleOnSubmitForm}>
      <menu className='button-container'>
        <button {...props} type="button">Cancel</button>
        <button type="submit">Save</button>
      </menu>
      <br />
      <label>TITLE</label>
      <input onChange={(e) => handleDataChange("title", e.target.value)} value={initialData.title} type="text" />

      <br />
      <label>DESCRIPTION</label>
      <textarea onChange={(e) => handleDataChange("description", e.target.value)} value={initialData.description} />
      <br />
      <label>DUE DATE</label>
      <input onChange={(e) => handleDataChange("dueDate", e.target.value)} value={initialData.dueDate} type="date" />
    </form>
  )
}

export default MainBody;