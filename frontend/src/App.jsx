import API from "./api";
import Addpatients from "./components/Addpatients"
import Patientlist from "./components/Patientlist"
import { useEffect, useRef,useState } from "react"

function App() {
  const listRef = useRef();
  const [patients, setPatients] = useState([]);
  const [editPatient, setEditPatient] = useState(null);


  const fetchPatients=async()=>{
    const response= await API.get("/api/patients");
    setPatients(response.data)
  }

  useEffect(()=>{
    fetchPatients();
  },[])
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">
      Hospital Management System
      </h1>

      <div className="max-w-5xl mx-auto space-y-8">
        <Addpatients  
         fetchPatients={fetchPatients}
         editPatient={editPatient}
         setEditPatient={setEditPatient}
        />
        <Patientlist
         patients={patients}
         fetchPatients={fetchPatients}
         setEditPatient={setEditPatient}
        />
      </div>
    </div>
  )
}

export default App
