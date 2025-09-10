import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

function Admin() {
  const [about, setAbout] = useState({ name: "", bio: "", profileImage: "" });
  const [projects, setProjects] = useState([]);
  const [newProject, setNewProject] = useState({ title: "", description: "", link: "" });

  useEffect(() => {
    axios.get(`${API_URL}/about`).then(res => res.data && setAbout(res.data));
    axios.get(`${API_URL}/projects`).then(res => setProjects(res.data));
  }, []);

  const handleAboutUpdate = async (e) => {
    e.preventDefault();
    await axios.put(`${API_URL}/about`, about);
    alert("About updated!");
  };

  const handleAddProject = async (e) => {
    e.preventDefault();
    const res = await axios.post(`${API_URL}/projects`, newProject);
    setProjects([...projects, res.data]);
    setNewProject({ title: "", description: "", link: "" });
  };

  const handleUpdateProject = async (id, updatedProject) => {
    const res = await axios.put(`${API_URL}/projects/${id}`, updatedProject);
    setProjects(projects.map(p => (p._id === id ? res.data : p)));
  };

  const handleDeleteProject = async (id) => {
    await axios.delete(`${API_URL}/projects/${id}`);
    setProjects(projects.filter(p => p._id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>⚙️ Admin Panel</h1>

      {/* About Form */}
      <h2>About</h2>
      <form onSubmit={handleAboutUpdate}>
        <input value={about.name} placeholder="Name"
          onChange={(e) => setAbout({ ...about, name: e.target.value })} />
        <br />
        <textarea value={about.bio} placeholder="Bio"
          onChange={(e) => setAbout({ ...about, bio: e.target.value })} />
        <br />
        <input value={about.profileImage} placeholder="Profile Image URL"
          onChange={(e) => setAbout({ ...about, profileImage: e.target.value })} />
        <br />
        <button type="submit">Save</button>
      </form>

      {/* Projects Form */}
      <h2 style={{ marginTop: "20px" }}>Projects</h2>
      <form onSubmit={handleAddProject}>
        <input value={newProject.title} placeholder="Title"
          onChange={(e) => setNewProject({ ...newProject, title: e.target.value })} />
        <br />
        <textarea value={newProject.description} placeholder="Description"
          onChange={(e) => setNewProject({ ...newProject, description: e.target.value })} />
        <br />
        <input value={newProject.link} placeholder="Link"
          onChange={(e) => setNewProject({ ...newProject, link: e.target.value })} />
        <br />
        <button type="submit">Add Project</button>
      </form>

      {/* Project List */}
      <ul>
        {projects.map((p) => (
          <li key={p._id}>
            <strong>{p.title}</strong> - {p.description}
            {" "}
            <a href={p.link} target="_blank" rel="noreferrer">Visit</a>
            <br />
            <button onClick={() => handleUpdateProject(p._id, { ...p, title: p.title + " (Updated)" })}>
              Update
            </button>
            <button onClick={() => handleDeleteProject(p._id)} style={{ marginLeft: "10px" }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Admin;
