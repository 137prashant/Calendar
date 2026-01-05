import { useEffect, useState } from "react";
import "./App.css";
import Login from "./component/login";
import { useDispatch, useSelector } from "react-redux";
import { checkLocalExpiry, checkTokenExpiry } from "./store/slices/authSlices";
import Calendar from "./component/calendar/calendar";


function App() {
  const dispatch = useDispatch();
  const auth = useAuth();


  if (!auth.isAuthenticated) {
    return <Login />;
  }

  return (
    <>
      <h1>hello</h1>
      <Calendar/>
         </>
  );
}

export default App;

function useAuth() {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(checkLocalExpiry());
    const interval = setInterval(() => {
      dispatch(checkTokenExpiry());
    }, 10000);
    return () => clearInterval(interval);
  }, []);
  return auth;
}
