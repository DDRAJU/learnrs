import React, { useEffect, useState } from 'react';
import DashboardCSS from './DashboardCSS.css';
import POPupaction from './POPupaction';
import PopupForm from './POPUPForm';
import POPUpform from './POPUpform.css'
import PopupFormEdit from './POPUPFormEdit';
import ViewForm from './ViewForm';
import PopupEditForm from './PopupFormView';
const DashboardPage = () => {

   // View Record 

     const [selectedRecord, setSelectedRecord] = useState(null);
     

     // Edit Record ..

     const [editingRecord, setEditingRecord] = useState(null);





  // POPUP ...
   const [isPopupOpen, setIsPopupOpen] = useState(false);
    
      const openPopup = () => {
        setIsPopupOpen(true);
      };
    
      const closePopup = () => {
        setIsPopupOpen(false);
        fetchUsers();
        
      };

      // View

       const [isPopupOpenV, setIsPopupOpenV] = useState(false);
    
      const openPopupV = (selectedRecord) => {
       // alert(selectedRecord);
        setIsPopupOpenV(true);
        setSelectedRecord(selectedRecord);
      };
    
      const closePopupV = () => {
        setIsPopupOpenV(false);
        
      };

      // Edit Record ...

      const [isPopupOpenE, setIsPopupOpenE] = useState(false);
    
      const openPopupE = (editingRecord) => {
      // alert(editingRecord.id);
        setIsPopupOpenE(true);
        setEditingRecord(editingRecord);
      };
    
      const closePopupE = () => {
        setIsPopupOpenE(false);
        
      };

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

   // Add New Item 
   const [newItemFirstName, setNewItemFirstName] = useState('');
   const [newItemLastName, setNewItemLastName] = useState('');
   const [newItemLastEmail, setNewItemEmail] = useState('');


  // Editing List 
   const [editingItem, setEditingItem] = useState(null); 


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


  
  // Getting List of Records ...

    const fetchUsers = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/users/ls');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
  

    fetchUsers();
  }, []); // Empty dependency array means this effect runs once after the initial render

   // DELETE Operation
  const handleDelete = (id) => {
    fetch(`http://localhost:8080/api/users/${id}`, {
      method: 'DELETE',
    })
      .then(() => {
        setUsers(users.filter(user => user.id !== id));
      })
      .catch(error => console.error('Error deleting item:', error));
  };

  // Updating the Record 

   // UPDATE Operation
  const handleUpdate = (id, firstName, lastName,email) => {
    const updatedUser = { firstName: firstName, lastName: lastName,email:email };
    fetch(`http://localhost:8080/api/users/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedUser),
    })
      .then(response => response.json())
      .then(data => {
        setUsers(users.map(user => (user.id === id ? data : user)));
        setEditingItem(null); // Exit editing mode
      })
      .catch(error => console.error('Error updating item:', error));
  };

// View Record ... 

 const handleViewRecord = async (id) => {

    alert("Edit Mode ..."+id);
   try {
        const response = await fetch(`http://localhost:8080/api/users/${id}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        alert();
         const recordData = await response.json();
         setSelectedRecord(recordData);

      } catch (err) {
     setError(err);
      }
  };

  // Search Logic ...
//const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5); // Or make it dynamic
  const [searchTerm, setSearchTerm] = useState('');

 
    // Filter data based on search term
    const filteredData = users.filter(item =>
      item.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||item.lastName.toLowerCase().includes(searchTerm.toLowerCase())  ||item.email.toLowerCase().includes(searchTerm.toLowerCase())// Adjust 'name' to your field
    );
  
    // Calculate pagination values
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  
    const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset page on new search
  };
      // Filter data based on search term 

  // Editing ... 

  


  if (loading) {
    return <div>Loading users...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div>
      <br/>


       <div style={{float:'right'}}><button onClick={openPopup}> Create Form</button></div>
      {isPopupOpen && <PopupForm onClose={closePopup} />}

       {/* Create Form */}
      {/*<div>
        <input
          type="text"
          placeholder="Enter First Name "
          value={newItemFirstName}
          onChange={(e) => setNewItemFirstName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter Last Name "
          value={newItemLastName}
          onChange={(e) => setNewItemLastName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Email"
          value={newItemLastEmail}
          onChange={(e) => setNewItemEmail(e.target.value)}
        />

        <button onClick={handleCreate}>ADD</button>
      </div>
          */}

     <br/>

    <input
        type="text"
        placeholder="Search..."
        value={searchTerm}
        onChange={handleSearchChange}
      />

      <table>

         <thead>
    <tr>
        <th> SNO</th>
      <th> FIRST NAME</th>
      <th> LAST NAME</th>
      <th>EMAIL</th>
      <th> EDIT</th>
      <th> DELETE</th>
      <th> VIEW</th>
    </tr>
  </thead>

<tbody>
        {currentItems.map(user => (
            
          <tr key={user.id}>
          
             <>
            
             <td>{user.id}</td>
            <td>{user.firstName}</td>
            <td> {user.lastName}</td>
            <td>{user.email}</td>
            <td><button onClick={() => openPopupE(user)}> Edit</button>
            
            
             
            
            </td>
            <td><button type="button" onClick={() => handleDelete(user.id)} value="Delete">Delete</button></td>
            
            <td>
              
              <button onClick={() => openPopupV(user)}>  View</button>
              
            </td>

            </>
            
          </tr>
          
        ))}

       


        </tbody>
      </table>

 {/* Pagination controls */}
     
      {Array.from({ length: totalPages }, (_, i) => (
        <button key={i + 1} onClick={() => handlePageChange(i + 1)}>
          {i + 1}
        </button>
      ))}
      <>
      {isPopupOpenV && <PopupFormEdit onClose={closePopupV} value={selectedRecord}/>}
      </>

      <>
      {isPopupOpenE && <PopupEditForm onClose={closePopupE} value={editingRecord}/>}
      </>
    </div>
  );

}

export default DashboardPage