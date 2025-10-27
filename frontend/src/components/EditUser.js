import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUser, updateUser, clearSelectedUser, clearMessages } from '../features/usersSlice';
import { useNavigate, useParams } from 'react-router-dom';

export default function EditUser() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedUser, loading, errors, success } = useSelector(state => state.users);

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    dob: ''
  });

  useEffect(() => {
    dispatch(clearMessages());
    dispatch(fetchUser(id));
    return () => dispatch(clearSelectedUser());
  }, [dispatch, id]);

  useEffect(() => {
    if (selectedUser) {
      setForm({
        firstName: selectedUser.first_name,
        lastName: selectedUser.last_name,
        email: selectedUser.email,
        dob: selectedUser.dob
      });
    }
  }, [selectedUser]);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateUser({ id, payload: form })).then(res => {
      if (!res.error) navigate('/'); // go back to list on success
    });
  };

  return (
    <div className="card">
      <div className="card-header header-pink">Edit User</div>
      <div className="card-body">
        {errors && <div className="alert alert-danger">{JSON.stringify(errors)}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>First Name</label>
            <input type="text" name="firstName" className="form-control" value={form.firstName} onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label>Last Name</label>
            <input type="text" name="lastName" className="form-control" value={form.lastName} onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label>Email</label>
            <input type="email" name="email" className="form-control" value={form.email} onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label>DOB</label>
            <input type="date" name="dob" className="form-control" value={form.dob} onChange={handleChange} />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>Update</button>
        </form>
      </div>
    </div>
  );
}
