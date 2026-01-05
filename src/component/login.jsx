import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../store/slices/authSlices";
function Login(){
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
      e.preventDefault();
    if(!form.email || !form.password){
        return
    }
    const accessToken = `accesstoken123${Date.now()}`
    const refreshToken = `refreshtoken321${Date.now()}`
    dispatch(login({
        email: form.email,
        token:accessToken,
        refreshToken,
    }))
    setForm({
        email: "",
        password: "",
    })
  };

  const handleInput = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };


  return (
    <div>
      <h1>login</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="your email"
          name="email"
          value={form.email}
          onChange={(e) => handleInput(e)}
        />
        <input
          type="password"
          placeholder="your password"
          name="password"
          value={form.password}
          onChange={(e) => handleInput(e)}
        />
        <button type="submit">login</button>
      </form>
    </div>
  );
};

export default Login;
