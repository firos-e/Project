import React from 'react';
import styles from './pages.module.css';

const Dashboard = () => {
  return (
    <div>
        <div className={styles.main_container}>
          <h1 className={styles.heading}>Welcome Admin</h1>

          <div>
            <img src='\image_1.png' className={styles.image_1}/>
          </div>

        </div>
    </div>
  )
}

export default Dashboard