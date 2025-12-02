import React from 'react';
import styles from './Home.module.css';
import Navbar from '../Components/NavBar/NavBar'
import Sidebar from '../Components/SideBar/Sidebar'
import AdminRoutes from './AdminRoutes'

const AdminHomePage = () => {
  return (
    <div>
        <div className={styles.body}>
        
          <Sidebar />
         <div className={styles.routes}> <AdminRoutes /></div>
        </div>
    </div>
  )
}

export default AdminHomePage