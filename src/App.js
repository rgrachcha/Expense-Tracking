import './App.css';
import Header from './Components/Header';
import Footer from './Components/Footer';
import Home from './Pages/Home';
import About from './Pages/About';
import Services from './Pages/Services';
import Features from './Pages/Features';
import Contact from './Pages/Contact';
import Login from './Pages/Login';
import Register from './Pages/Register';
import { Routes, Route } from 'react-router-dom';
import AdminDashboard from './Pages/Admin/AdminDashboard';

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/services' element={<Services/>}></Route>
        <Route path='/features' element={<Features/>}></Route>
        <Route path="/contact" element={<Contact/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/register' element={<Register/>}></Route>
        <Route path='/admindashboard' element={<AdminDashboard/>}></Route>
      </Routes>
    </>
  );
}
export default App;
