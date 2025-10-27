import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createUser, clearMessages } from '../features/usersSlice';
import { useNavigate } from 'react-router-dom';

function validateEmail(email){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function is18OrOlder(dob){
  const d = new Date(dob);
  if (isNaN(d)) return false;
  const today = new Date();
  let age = today.getFullYear() - d.getFullYear();
  const m = today.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < d.getDate())) age--;
  return age >= 18;
}

export default function RegisterForm(){
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { errors: serverErrors, success } = useSelector(s => s.users);

  const [form, setForm] = useState({
    firstName:'', lastName:'', email:'', password:'', confirmPassword:'', dob:''
  });
  const [errors, setErrors] = useState({});

  useEffect(()=>{ dispatch(clearMessages()); },[dispatch]);

  useEffect(()=>{
    if(success){
      // short delay then go to list
      setTimeout(()=> navigate('/'), 900);
    }
  },[success,navigate]);

  const onChange = e => {
    setForm({...form, [e.target.name]: e.target.value});
    setErrors(prev => ({...prev, [e.target.name]: null}));
  };

  const clientValidate = ()=>{
    const err = {};
    if (!form.firstName.trim()) err.firstName = 'First Name is required';
    else if (form.firstName.length > 50) err.firstName = 'Max 50 characters';
    if (!form.lastName.trim()) err.lastName = 'Last Name is required';
    else if (form.lastName.length > 50) err.lastName = 'Max 50 characters';
    if (!form.email.trim()) err.email = 'Email is required';
    else if (!validateEmail(form.email)) err.email = 'Invalid email format';
    if (!form.password) err.password = 'Password is required';
    else if (form.password.length < 8) err.password = 'At least 8 characters';
    if (!form.confirmPassword) err.confirmPassword = 'Confirm Password is required';
    else if (form.confirmPassword !== form.password) err.confirmPassword = 'Passwords must match';
    if (!form.dob) err.dob = 'Date of birth is required';
    else if (!is18OrOlder(form.dob)) err.dob = 'Must be at least 18 years old';
    return err;
  };

  const onSubmit = e => {
    e.preventDefault();
    const v = clientValidate();
    if (Object.keys(v).length) { setErrors(v); return; }
    dispatch(createUser(form));
  };

  return (
    <div className="card ui-card">
      <div className="card-header header-pink d-flex justify-content-between align-items-center">
        <div>1. Get Started</div>
        <div className="chev">▴</div>
      </div>

      <div className="card-body section-body">
        <form onSubmit={onSubmit} noValidate>
          <div className="row g-3">
            <div className="col-md-6 form-group">
              <label className="form-label">First Name <span className="text-danger">*</span></label>
              <input name="firstName" className="form-control" value={form.firstName} onChange={onChange} maxLength={50} />
              <small className="text-danger">{errors.firstName || (serverErrors && serverErrors.firstName)}</small>
            </div>

            <div className="col-md-6 form-group">
              <label className="form-label">Last Name <span className="text-danger">*</span></label>
              <input name="lastName" className="form-control" value={form.lastName} onChange={onChange} maxLength={50} />
              <small className="text-danger">{errors.lastName || (serverErrors && serverErrors.lastName)}</small>
            </div>

            <div className="col-md-6 form-group">
              <label className="form-label">Email <span className="text-danger">*</span></label>
              <input name="email" type="email" className="form-control" value={form.email} onChange={onChange} />
              <small className="text-danger">{errors.email || (serverErrors && serverErrors.email)}</small>
            </div>

            <div className="col-md-6 form-group">
              <label className="form-label">Date of Birth <span className="text-danger">*</span></label>
              <input name="dob" type="date" className="form-control" value={form.dob} onChange={onChange} />
              <small className="form-text text-muted">Must be 18 years old</small>
              <small className="text-danger">{errors.dob || (serverErrors && serverErrors.dob)}</small>
            </div>

            <div className="col-md-6 form-group">
              <label className="form-label">Password <span className="text-danger">*</span></label>
              <input name="password" type="password" className="form-control" value={form.password} onChange={onChange} />
              <small className="text-danger">{errors.password || (serverErrors && serverErrors.password)}</small>
            </div>

            <div className="col-md-6 form-group">
              <label className="form-label">Confirm Password <span className="text-danger">*</span></label>
              <input name="confirmPassword" type="password" className="form-control" value={form.confirmPassword} onChange={onChange} />
              <small className="text-danger">{errors.confirmPassword || (serverErrors && serverErrors.confirmPassword)}</small>
            </div>
          </div>

          <div className="mt-4 d-grid">
            <button type="submit" className="btn btn-primary sub-btn">Submit</button>
          </div>

          {serverErrors && serverErrors.general && (
            <div className="alert alert-danger mt-3">{serverErrors.general}</div>
          )}
          {success && <div className="alert alert-success mt-3">{success}</div>}
        </form>
      </div>

      {/* Additional accordion-like sections to match screenshot (collapsed) */}
      <div className="card-header header-pink mt-3 small-header">2. Essentials</div>
      <div className="card-body section-body">
        <div className="row">
          <div className="col-6">Input Package</div>
          <div className="col-6">Procedures</div>
        </div>
      </div>
    </div>
  );
}
