import '../index.css';
import image from "../assets/no-projects.png"

const StartMainBody = ({...props}) => {
  return(
    <div className='main-body-style'>
      <img src={image} width={80} height={20}/>
    <h2><strong>No Project Selected</strong></h2>
    <br />
    <p>Select a project or get started with a new one</p>
    <br />
    <button {...props} > Create new project </button>
    </div>
  )
}

export default StartMainBody;