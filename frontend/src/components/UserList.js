import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers, deleteUser, fetchUser, clearSelectedUser } from '../features/usersSlice';
import { Link, useNavigate } from 'react-router-dom';

export default function UserList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { list, loading, errors, success } = useSelector(s => s.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

 const handleDelete = (id) => {
  if (window.confirm('Are you sure you want to delete this user?')) {
    dispatch(deleteUser(id))
      .unwrap() // unwrap returns promise
      .then(() => {
        // Already handled by slice: user removed from list immediately
      })
      .catch(err => console.log(err));
  }
};


  const handleEdit = (id) => {
    dispatch(clearSelectedUser()); // Clear any previously selected user
    dispatch(fetchUser(id)).then(() => {
      navigate(`/edit/${id}`);
    });
  };

  const handleView = (id) => {
    dispatch(clearSelectedUser());
    dispatch(fetchUser(id)).then(() => {
      navigate(`/view/${id}`);
    });
  };

  return (
    <div className="card">
      <div className="card-header header-pink">User List</div>
      <div className="card-body">
        {errors && <div className="alert alert-danger">{JSON.stringify(errors)}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <div className="mb-3 d-flex justify-content-between">
          <h5>Users</h5>
          <Link to="/register" className="btn btn-primary">Add New</Link>
        </div>

        {loading ? <div>Loading...</div> : (
          <div className="table-responsive">
            <table className="table table-striped align-middle">
              <thead className="table-light">
                <tr>
                  <th>User Name</th>
                  <th>Email</th>
                  <th>DOB</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {list.length ? list.map(u => (
                  <tr key={u.id}>
                    <td>{u.first_name} {u.last_name}</td>
                    <td>{u.email}</td>
                    <td>{u.dob}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-secondary me-1" onClick={() => handleView(u.id)}>View</button>
                      <button className="btn btn-sm btn-outline-primary me-1" onClick={() => handleEdit(u.id)}>Edit</button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(u.id)}>Delete</button>
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan="4">No users found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
