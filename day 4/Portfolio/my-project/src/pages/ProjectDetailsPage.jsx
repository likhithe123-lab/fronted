import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

const GITHUB_USER = "octocat";

const ProjectDetailsPage = () => {
  const { repoName } = useParams();
  const [repo, setRepo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadRepo = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(
          `https://github.com{GITHUB_USER}/${repoName}`
        );
        if (!res.ok) {
          throw new Error(`Repository not found (${res.status})`);
        }
        const data = await res.json();
        setRepo(data);
      } catch (err) {
        setError(err.message || "Could not load project details");
      } finally {
        setLoading(false);
      }
    };

    loadRepo();
  }, [repoName]);

  if (loading) {
    return <p className="text-gray-600">Loading project details...</p>;
  }

  if (error) {
    return (
      <div className="space-y-3">
        <p className="text-red-600 font-medium">Error: {error}</p>
        <Link to="/projects" className="text-sm text-indigo-600 hover:underline">
          ← Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Link to="/projects" className="text-sm text-indigo-600 hover:underline">
        ← Back to Projects
      </Link>
      <div className="p-5 bg-white border border-gray-200 rounded-lg space-y-3">
        <h1 className="text-2xl font-bold text-gray-900">{repo.name}</h1>
        <p className="text-gray-600">
          {repo.description || "No description provided."}
        </p>
        <div className="flex flex-wrap gap-4 text-sm text-gray-700">
          <span>Language: <strong>{repo.language || "N/A"}</strong></span>
          <span>★ Stars: <strong>{repo.stargazers_count}</strong></span>
          <span>Forks: <strong>{repo.forks_count}</strong></span>
        </div>
        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700"
        >
          View on GitHub
        </a>
      </div>
    </div>
  );
};

export default ProjectDetailsPage;

