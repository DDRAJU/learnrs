import React from 'react'
import CreateForm from './CreateForm';

function POPup(props) {
  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <h2></h2>
        <p>
            <CreateForm/>
        </p>
        <button onClick={props.onClose}>Close</button>
      </div>
    </div>
  );
}
export default POPup