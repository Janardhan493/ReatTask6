import React, { useState, useEffect } from 'react';

function Task6() {
  const [users, setUsers] = useState([]);         
  const [loading, setLoading] = useState(true);     
  const [error, setError] = useState(null);       

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const data = await response.json();
        setUsers(data); 
      } catch (err) {
        setError(err.message); 
      } finally {
        setLoading(false); 
      }
    };
    fetchUserData();
  }, []);

  // --- Inline Styles Blueprint ---
  const styles = {
    container: {
      maxWidth: '1000px',
      margin: '30px auto',
      padding: '20px',
      backgroundColor: '#ffffff',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
      fontFamily: 'Arial, sans-serif',
    },
    header: {
      textAlign: 'center',
      color: '#2c3e50',
      marginBottom: '20px',
      fontSize: '1.8rem',
      fontWeight: 'bold',
    },
    wrapper: {
      overflowX: 'auto',
      borderRadius: '8px',
      border: '1px solid #cbd5e1',
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      textAlign: 'left',
      fontSize: '0.95rem',
      backgroundColor: '#ffffff',
    },
    th: {
      backgroundColor: '#4a5568',
      color: '#ffffff',
      padding: '14px 16px',
      fontWeight: 'bold',
      borderBottom: '2px solid #2d3748',
    },
    td: {
      padding: '14px 16px',
      borderBottom: '1px solid #e2e8f0',
      color: '#334155',
    },
    loadingContainer: {
      textAlign: 'center',
      padding: '50px 20px',
      fontFamily: 'Arial, sans-serif',
      fontSize: '1.2rem',
      color: '#4a5568',
    }
  };

  if (loading) {
    return <div style={styles.loadingContainer}>Loading user records, please wait...</div>;
  }

  if (error) {
    return <div style={{...styles.loadingContainer, color: 'red'}}>Error: {error}</div>;
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>User Directory (Task 6)</h2>
      
      <div style={styles.wrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Username</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Phone Number</th>
              <th style={styles.th}>Website</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr 
                key={user.id} 
                style={{ backgroundColor: index % 2 === 0 ? '#ffffff' : '#f8fafc' }}
              >
                <td style={styles.td}>{user.id}</td>
                <td style={{ ...styles.td, fontWeight: 'bold', color: '#0f172a' }}>{user.name}</td>
                <td style={styles.td}>{user.username}</td>
                <td style={{ ...styles.td, color: '#2563eb' }}>{user.email}</td>
                <td style={styles.td}>{user.phone}</td>
                <td style={styles.td}>
                  <a 
                    href={`http://${user.website}`} 
                    target="_blank" 
                    rel="noreferrer" 
                    style={{ color: '#0d9488', textDecoration: 'none', fontWeight: 'bold' }}
                  >
                    {user.website}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Task6;