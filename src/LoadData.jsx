  
      const fetchAndExportData = async () => {
          
        
        try {
             const response = await fetch('http://localhost:8080/api/users/ls');
             if (!response.ok) {
               throw new Error(`HTTP error! status: ${response.status}`);
             }
             const data = await response.json();
               return data;
           //  setUsers(data);
           } catch (err) {
            // setError(err);
            return null;
           } 
         };
     

    // Export a promise that resolves with the fetched data
    export const USERS_DATA_PROMISE = fetchAndExportData();