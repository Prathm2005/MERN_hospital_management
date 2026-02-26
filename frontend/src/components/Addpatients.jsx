import React, { useState } from "react";
import API from "../api.js";

const Addpatients = ({ fetchPatients, editPatient, setEditPatient }) => {

  const [form, setForm] = useState({
    name: "",
    age: "",
    disease: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if(editPatient){
        await API.put(`/api/patients/${editPatient._id}`, form);
        setEditPatient(null)
      }else{
        await API.post("/api/patients", form);
      }

      setForm({ name: "", age: "", disease: "" });
      fetchPatients();
    } catch (error) {
      console.error("Error adding patient:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="bg-white shadow-xl rounded-2xl p-6">
      <h2 className="text-2xl font-bold mb-4 text-blue-600">
        Add Patient
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Type Patient name here"
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          required
        />

        <input
          name="age"
          type="number"
          value={form.age}
          onChange={handleChange}
          placeholder="Type Patient age here"
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          required
        />

        <input
          name="disease"
          value={form.disease}
          onChange={handleChange}
          placeholder="What disease patient have?"
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          required
        />

        <button
          type="submit"
          className={`w-full text-white p-3 rounded-lg transition ${
            editPatient
              ? "bg-yellow-500 hover:bg-yellow-600"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {editPatient ? "Update Patient" : "Add Patient"}
        </button>
      </form>
    </div>
  );
};

export default Addpatients;