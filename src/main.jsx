import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { Plus, Home as HomeIcon, LayoutDashboard } from "lucide-react";

import "./index.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:4000";
axios.defaults.withCredentials = true;

function Navbar(){
  return (
    <nav className="flex items-center justify-between px-6 py-3 bg-white dark:bg-gray-800 shadow">
      <div className="flex items-center gap-4">
        <Link to="/" className="font-bold text-lg flex items-center gap-2">
          <HomeIcon className="w-5 h-5"/> Form Builder
        </Link>
        <Link to="/dashboard" className="hover:underline flex items-center gap-1">
          <LayoutDashboard className="w-4 h-4"/> Dashboard
        </Link>
      </div>
    </nav>
  )
}

function Home(){
  return (
    <motion.div className="p-10 text-center" initial={{opacity:0}} animate={{opacity:1}}>
      <h1 className="text-3xl font-bold mb-4">MERN Airtable-Connected Form Builder</h1>
      <p className="mb-6">Login to start creating interactive forms connected to Airtable.</p>
      <a href={`${API}/api/auth/airtable/login`} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">Login with Airtable</a>
    </motion.div>
  );
}

function Dashboard(){
  const [me, setMe] = React.useState(null);
  const [forms, setForms] = React.useState([]);
  const nav = useNavigate();
  React.useEffect(()=>{
    axios.get(`${API}/api/auth/me`).then(r=>setMe(r.data.user)).catch(()=>{});
    axios.get(`${API}/api/forms`).then(r=>setForms(r.data));
  },[]);
  return (
    <div className="p-8 space-y-6">
      <h2 className="text-2xl font-semibold">Dashboard</h2>
      {me && <p>Welcome, <span className="font-medium">{me.name}</span> ({me.email})</p>}
      <button onClick={()=>nav("/builder")} className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg">
        <Plus className="w-4 h-4"/> New Form
      </button>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {forms.map(f=>(
          <motion.div key={f._id} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow hover:shadow-lg"
            whileHover={{scale:1.02}}>
            <h3 className="font-bold text-lg">{f.name}</h3>
            <div className="mt-2 flex gap-3 text-sm">
              <Link to={`/builder?id=${f._id}`} className="text-blue-600 hover:underline">Edit</Link>
              <Link to={`/form/${f._id}`} className="text-green-600 hover:underline">View</Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function App(){
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        {/* Placeholder for builder + viewer */}
      </Routes>
    </BrowserRouter>
  )
}

createRoot(document.getElementById("root")).render(<App/>);