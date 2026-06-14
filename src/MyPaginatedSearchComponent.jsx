import React, { useState, useEffect } from 'react';

function MyPaginatedComponent() {
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5); // Or make it dynamic
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Fetch all data from API
    const fetchData = async () => {
      const response = await fetch('http://localhost:8080/api/users/ls');
      const result = await response.json();
      setData(result);
    };
    fetchData();
  }, []);

  // Filter data based on search term
  const filteredData = data.filter(item =>
    item.firstName.toLowerCase().includes(searchTerm.toLowerCase()) // Adjust 'name' to your field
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

  return (
    <div>
      <input
        type="text"
        placeholder="Search..."
        value={searchTerm}
        onChange={handleSearchChange}
      />
      {/* Render currentItems */}
      <table>

           <thead>
    <tr>
        <th> SNO</th>
      <th> FIRST NAME</th>
      <th> LAST NAME</th>
      <th>EMAIL</th>
      
    </tr>
  </thead>

      
<tbody>
      {currentItems.map(item => (
        <tr key={item.id}>
          
            
            
             <td>{item.id}</td>
            <td>{item.firstName}</td>
            <td> {item.lastName}</td>
            <td>{item.email}</td>
            </tr>
        
      ))}
      {/* Pagination controls */}
      {Array.from({ length: totalPages }, (_, i) => (
        <button key={i + 1} onClick={() => handlePageChange(i + 1)}>
          {i + 1}
        </button>
      ))}
      </tbody>
      </table>
    </div>
  );
}

export default MyPaginatedComponent;