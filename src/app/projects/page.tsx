export default function ProjectsPage() {
  const projects = [
    { id: "1", name: "Project Alpha", description: "AI code assistant integration", status: "active" },
    { id: "2", name: "Project Beta", description: "Model fine-tuning pipeline", status: "completed" },
    { id: "3", name: "Project Gamma", description: "Dataset creation and validation", status: "pending" },
  ];

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Projects</h1>
      <div className="space-y-4">
        {projects.map((project) => (
          <div key={project.id} className="bg-surface border border-border-input rounded-md p-4">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-semibold">{project.name}</div>
                <div className="text-sm text-text-muted mb-1">{project.description}</div>
              </div>
              <div className="text-sm text-text-muted">{project.status}</div>
            </div>
          </div>
        ))}
        {projects.length === 0 && <div className="text-text-muted">No projects yet. Create your first project.</div>}
      </div>
    </div>
  );
}
