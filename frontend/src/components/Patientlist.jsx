import API from "../api";

const Patientlist = ({ patients, fetchPatients, setEditPatient }) => {

  const deletePatient = async (id) => {
    try {
      await API.delete(`/api/patients/${id}`);
      fetchPatients();
    } catch (error) {
      console.error("Error deleting:", error);
    }
  };

  return (
    <div className="bg-white shadow-xl rounded-2xl p-6">
      <h2 className="text-2xl font-bold mb-4 text-blue-600">
        List of Patients
      </h2>

      <div className="grid md:grid-cols-2 gap-4">
        {patients.map((item) => (
          <div
            key={item._id}
            className="bg-gray-100 p-4 rounded-xl shadow hover:shadow-md transition"
          >
            <p className="font-semibold text-lg">{item.name}</p>
            <p>Age: {item.age}</p>
            <p>Disease: {item.disease}</p>

            <div className="flex gap-3 mt-3">
              <button
                onClick={() => setEditPatient(item)}
                className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition"
              >
                Edit
              </button>

              <button
                onClick={() => deletePatient(item._id)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Patientlist;