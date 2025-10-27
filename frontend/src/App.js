import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import UserList from './components/UserList';
import RegisterForm from './components/RegisterForm';
import EditUser from './components/EditUser';
import ViewUser from './components/ViewUser'

export default function App(){
  return (
    <BrowserRouter>
      <div className="app-shell">
        <aside className="left-rail"></aside>
        <div className="main">
          <header className="topbar container-fluid px-3">
            <div className="d-flex justify-content-between align-items-center">
              <div className="breadcrumb-custom">Home &gt; Configuration &gt; Document Categories &gt; Category</div>
              <div>
                <Link to="/" className="btn btn-sm btn-outline-secondary me-2">User List</Link>
                <Link to="/register" className="btn btn-sm btn-primary">Add New</Link>
              </div>
            </div>
          </header>

          <main className="container py-4">
            <Routes>
              <Route path="/" element={<UserList/>}/>
              <Route path="/register" element={<RegisterForm/>}/>
                 <Route path="/edit/:id" element={<EditUser />} />
                 <Route path="/view/:id" element={<ViewUser />} />

            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  )
}
