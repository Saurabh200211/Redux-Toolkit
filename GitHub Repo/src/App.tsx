import React, { useState } from "react";
import { useGetUserReposQuery } from "./features/userApi";

const App: React.FC = () => {
  const [username, setUsername] = useState("Saurabh200211");
  const [submittedUser, setSubmittedUser] = useState("");

  const { data: repos, error, isLoading } = useGetUserReposQuery(submittedUser);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedUser(username.trim());
  };

  return (
    <div  style={{
        maxWidth: "400px",
        margin: "40px auto",
        padding: "20px",
        borderRadius: "12px",
        textAlign: "center",
        
      }}

    >
      <h2>GitHub Repositories</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter GitHub username"
        />
        <button type="submit">Search</button>
      </form>

      {isLoading && <p>Loading...</p>}
      {error && <p>Error fetching repositories</p>}

      {repos && (
        <ul>
          {repos.map((repo: any) => (
            <li key={repo.id}>{repo.name} 
            <p>{repo.description}</p>
            </li>
       
          ))}
        </ul>
      )}
    </div>
  );
};

export default App;
 