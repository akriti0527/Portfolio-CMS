import { useEffect, useState } from "vite";
import axios from "axios";
import Admin from "./pages/Admin";

function App() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/projects")
      .then(res => setProjects(res.data))
      .catch(err => console.error("❌ API Error:", err));
  }, []);

  return (
    <div>
       <h1>Hello</h1>
      <nav style={{ padding: "10px", background: "#f0f0f0" }}>
        <Link to="/" style={{ marginRight: "10px" }}>Portfolio</Link>
        <Link to="/admin">Admin Panel</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    
      <h1>Portfolio</h1>
      <ul>
        {projects.map(p => (
          <li key={p._id}>{p.title} - {p.description}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;


