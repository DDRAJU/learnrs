import CreateForm from "./CreateForm";
import EditForm from "./EditForm";
import EditingForm from "./EditingForm";
import ViewForm from  "./ViewForm"
const PopupEditForm = ({ onClose,value}) => {
  return (
    <div className="popup-container">
      <div className="popup-content">
        <span className="close-button" onClick={onClose}>
          &times;
        </span>
        <h2></h2>
             <EditingForm value={value} onClose={onClose}/>
           
        
      </div>
    </div>
  );
};


export default PopupEditForm;