import React, { useState } from 'react'

const CreateForm = () => {


     const [users, setUsers] = useState([]);
      const [loading, setLoading] = useState(true);
      const [error, setError] = useState(null);
    
 // Add New Item 
   const [newItemFirstName, setNewItemFirstName] = useState('');
   const [newItemLastName, setNewItemLastName] = useState('');
   const [newItemLastEmail, setNewItemEmail] = useState('');

   // CREATE Operation
  const handleCreate = () => {
    const newItem = { firstName:newItemFirstName,lastName:newItemLastName,email:newItemLastEmail};
    fetch('http://localhost:8080/api/users/customers', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newItem),
    })
      .then(response => response.json())
      .then(data => {
        setUsers([...users, data]);
        
        setNewItemFirstName('');
        setNewItemLastName('');
        setNewItemEmail('');
       
      })
      .catch(error => console.error('Error creating item:', error));
  };


  return (
    <>
   <div>
        <input
          type="text"
          placeholder="Enter First Name "
          value={newItemFirstName}
          onChange={(e) => setNewItemFirstName(e.target.value)}
        />

        </div><div>
        <input
          type="text"
          placeholder="Enter Last Name "
          value={newItemLastName}
          onChange={(e) => setNewItemLastName(e.target.value)}
        />
</div>
  <div>
        <input
          type="text"
          placeholder="Enter Email"
          value={newItemLastEmail}
          onChange={(e) => setNewItemEmail(e.target.value)}
        />
</div>
<div>
        <button onClick={handleCreate}>ADD</button>
      </div>
     </> 
  )
}

export default CreateForm