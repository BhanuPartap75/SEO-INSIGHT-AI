import {Navigate,Outlet} from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function PublicRoute(){
  const {user,loading}= useApp();
  if(loading){
     return (
      <div className='min-h-screen flex items-center justify-center'>Loading...</div>
     )
  }
  return user? <Navigate to="/dashboard" replace/> : <Outlet/>
}