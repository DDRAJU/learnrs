import { useState } from "react";
import POPup from "./POPup";

function POPupaction() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const handleOpenPopup = () => {
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
  };

  return (
    <div>
      <h1></h1>
      <button onClick={handleOpenPopup}>Create Form</button> 

      {isPopupOpen && <POPup onClose={handleClosePopup} />}
    </div>
  );
}

export default POPupaction;