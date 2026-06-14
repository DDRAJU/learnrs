import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

const EditingForm = ({value,onClose}) => {

    const navigate = useNavigate();
     // Getting List of Records ...

      
     
     
      
   const [editingRecordF, setEditingRecordF] = useState({});

   useEffect(() => {
        setEditingRecordF(value); // Initialize form with data to edit
    }, [value]);


 const handleChange = (e) => {
     const { name, value } = e.target;

     console.log("name "+name);
     console.log("value "+value);
        setEditingRecordF(prevItem => ({
            ...prevItem,
            [name]: value
        }));
  };

   const handleCancel = () => {

   // alert("Cancel ");
    onClose();

  };




   const handleSave = (event) => {
    event.preventDefault();
    // Collect updated data from form
    const updatedRecord = {
      ...editingRecordF,
      // Update properties from form values
    };

    fetch(`http://localhost:8080/api/users/${updatedRecord.id}`, {
      method: 'PUT', // or PATCH
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedRecord),
    })
      .then(response => response.json())
      .then(data => {
        // Update records state
       
        setEditingRecordF(null);
       // alert("Successfully Updated ... ");
       
        onClose();
        window.location.reload();
        //fetchUsers();
      });
  };






  return (
    <div>

       


          <div>
          
          <form onSubmit={handleSave}>
            {/* Input fields for editing properties */}
           

           <div>
              <input
                type="text" name="firstName"
                value={editingRecordF.firstName}
                onChange={handleChange}
              /> </div>
            
             <div>
              <input
                type="text"  name="lastName"
                value={editingRecordF.lastName}
                onChange={handleChange}
              />
           </div>

             <div>
              <input
                type="text"  name="email"
                value={editingRecordF.email}
                onChange={handleChange}
              />
           </div> <br/>
            {/* Add more input fields as needed */}
           <div> <button type="submit">Save</button>
            <button type="button" onClick={handleCancel}>Cancel</button></div>
          </form>
        </div>


    </div>
  )
}

export default EditingForm