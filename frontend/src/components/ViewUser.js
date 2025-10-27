import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUser, clearSelectedUser } from '../features/usersSlice';
import { useParams, useNavigate } from 'react-router-dom';

export default function ViewUser() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedUser, loading, errors } = useSelector(state => state.users);

  useEffect(() => {
    dispatch(fetchUser(id));
    return () => dispatch(clearSelectedUser()); // Clear on unmount
  }, [dispatch, id]);

  if (loading) return <div className="text-center mt-3">Loading...</div>;
  if (errors) return <div className="alert alert-danger mt-3">{JSON.stringify(errors)}</div>;
  if (!selectedUser) return null;

  return (
    <div className="card mt-3 mx-auto" style={{ maxWidth: '600px' }}>
      <div className="card-header header-blue text-white">
        User Details
      </div>
      <div className="card-body">
        <div className="mb-3">
          <strong>First Name:</strong>
          <div>{selectedUser.first_name}</div>
        </div>
        <div className="mb-3">
          <strong>Last Name:</strong>
          <div>{selectedUser.last_name}</div>
        </div>
        <div className="mb-3">
          <strong>Email:</strong>
          <div>{selectedUser.email}</div>
        </div>
        <div className="mb-3">
          <strong>Date of Birth:</strong>
          <div>{selectedUser.dob}</div>
        </div>
        <div className="mb-3">
          <strong>Created At:</strong>
          <div>{selectedUser.created_at}</div>
        </div>
        <button className="btn btn-secondary" onClick={() => navigate('/')}>
          Back to List
        </button>
      </div>
    </div>
  );
}
