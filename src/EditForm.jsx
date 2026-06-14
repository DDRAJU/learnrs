import React, { useState } from 'react'

const EditForm = ({value}) => {
// Editing List 

   // View Record 


  return (
    <div>
       View Details of the Record ...
      <div>ID : {value.id}</div> 
      <div>First Name : {value.firstName}</div> 
      <div>Last Name: {value.lastName}</div> 
      <div> Email : {value.email}</div> 
 </div>
  )
}

export default EditForm