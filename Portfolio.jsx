import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

function Portfolio() {
  const [about, setAbout] = useState(null);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    axios.get(`${API_URL}/about`).then(res => setAbout(res.data));
    axios.get(`${API_URL}/projects`).then(res => setProjects(res.data));
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      {about && (
        <header style={{ marginBottom: "30px" }}>
          <img src={about.profileImage} alt="Profile" width="120" style={{ borderRadius: "50%" }} />
          <h1>{about.name}</h1>
          <p>{about.bio}</p>
        </header>
      )}

      <section>
        <h2>My Projects</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
          {projects.map((p) => (
            <div key={p._id} style={{ border: "1px solid #ccc", borderRadius: "10px", padding: "15px" }}>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <a href={p.link} target="_blank" rel="noreferrer">View Project</a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Portfolio;
