import { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const validateFile = (selectedFile) => {
    if (!selectedFile.name.toLowerCase().endsWith(".csv")) {
      setErrorMessage("Only CSV files are allowed.");
      return false;
    }
    return true;
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setErrorMessage("");
    setSuccessMessage("");

    if (selectedFile && validateFile(selectedFile)) {
      setFile(selectedFile);
    } else {
      setFile(null);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const droppedFile = e.dataTransfer.files[0];

    if (droppedFile && validateFile(droppedFile)) {
      setFile(droppedFile);
    }
  };

  const uploadCSV = async () => {
    if (loading) return;

    setErrorMessage("");
    setSuccessMessage("");

    if (!file) {
      setErrorMessage("Please upload a CSV file.");
      return;
    }

    const formData = new FormData();
    formData.append("employees", file);

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/uploads", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        setErrorMessage(errorData.message || "Something went wrong!");
        setLoading(false);
        return;
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "secret-santa-result.csv";
      a.click();
      window.URL.revokeObjectURL(url);

      setSuccessMessage("Assignments generated successfully!");
    } catch (err) {
      setErrorMessage("Network error: Could not connect to server.");
    }

    setLoading(false);
  };


  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-red-50 via-white to-green-50 px-4">
      <div className="bg-white shadow-lg border border-red-100 rounded-2xl p-10 w-full max-w-md mx-4">

        <h1 className="text-3xl font-bold text-red-700 text-center mb-6 tracking-wide">
          Secret Santa Game
        </h1>

        <label className="block mb-2 text-gray-700 font-medium">Upload Employees CSV</label>
        <div
          className={`border-2 border-dashed rounded-xl p-6 text-center mb-4 transition 
        ${dragActive ? "border-green-500 bg-green-50" : "border-red-300"}`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
        >
          {file ? (
            <p className="font-medium text-blue-700">{file.name}</p>
          ) : (
            <p className="text-gray-600 text-sm">
              Drag & drop here or choose below
            </p>
          )}
        </div>

        <input
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          disabled={loading}
          className="mb-4 w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-md
                   file:border file:border-red-700 file:text-red-700
                   file:bg-white hover:file:bg-red-700 hover:file:text-white file:cursor-pointer"
        />

        {errorMessage && (
          <div className="text-red-800 bg-red-100 border border-red-300 p-3 rounded-lg text-sm mb-4 font-semibold">
            {errorMessage}
          </div>
        )}
        {successMessage && (
          <div className="text-green-800 bg-green-100 border border-green-300 p-3 rounded-lg text-sm mb-4 font-semibold">
            {successMessage}
          </div>
        )}
        <button
          onClick={uploadCSV}
          disabled={loading}
          className={`w-full py-3 font-semibold rounded-lg text-white flex justify-center items-center gap-2
        ${loading
              ? "bg-red-300 cursor-not-allowed"
              : "bg-red-600 hover:bg-red-700 hover:shadow-lg"
            } transition-shadow duration-300`}
        >
          {loading ? "Processing..." : "Upload & Generate"}
        </button>
      </div>
    </div>
  );

}

export default App;
