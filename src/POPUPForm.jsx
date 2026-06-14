import CreateForm from "./CreateForm";
import EditForm from "./EditForm";
import ViewForm from  "./ViewForm"
const PopupForm = ({ onClose}) => {
  return (
    <div className="popup-container">
      <div className="popup-content">
        <span className="close-button" onClick={onClose}>
          &times;
        </span>
        <h2></h2>
             < CreateForm/>
           
        
      </div>
    </div>
  );
};


export default PopupForm;