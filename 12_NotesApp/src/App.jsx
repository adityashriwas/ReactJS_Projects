import { useEffect, useState } from "react";

const App = () => {
  const [heading, setHeading] = useState("");
  const [description, setDescription] = useState("");
  const [notes, setNotes] = useState([]);

  // Load notes once
  useEffect(() => {
    const Localnotes = localStorage.getItem("notes");
    if (Localnotes) {
      setNotes(JSON.parse(Localnotes));
    }
  }, []);

  const submitHandler = (e) => {
    e.preventDefault();

    const newNote = { heading, description };
    const updatedNotes = [...notes, newNote];

    setNotes(updatedNotes);
    localStorage.setItem("notes", JSON.stringify(updatedNotes));

    setHeading("");
    setDescription("");
  };

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Left Section */}
      <div className="w-1/2 px-16 py-12">
        <h1 className="text-3xl font-bold mb-8">Add Notes</h1>

        <form onSubmit={submitHandler}>
          <input
            type="text"
            placeholder="Enter Notes Heading"
            value={heading}
            onChange={(e) => setHeading(e.target.value)}
            className="w-full mb-6 px-4 py-3 bg-black border border-white rounded-md"
          />

          <textarea
            placeholder="Write Details here"
            rows={6}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full mb-8 px-4 py-3 bg-black border border-white rounded-md resize-none"
          />

          <button className="w-full bg-white text-black font-semibold py-3 rounded-md">
            Add Note
          </button>
        </form>
      </div>

      {/* Divider */}
      <div className="w-px bg-white my-10" />

      {/* Right Section */}
      <div className="w-1/2 px-16 py-12">
        <h1 className="text-3xl font-bold mb-8">Recent Notes</h1>

        {notes.map((elem, index) => (
          <div key={index} className="mb-4">
            <div className="p-4 bg-gray-200 rounded">
              <h2 className="text-black font-bold">{elem.heading}</h2>
              <p className="text-black">{elem.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
