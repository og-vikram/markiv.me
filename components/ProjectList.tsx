import { projects } from "@/lib/content";
import ProjectRow from "./ProjectRow";

export default function ProjectList() {
  return (
    <div className="reveal-stagger divide-y divide-light-outline-variant border-t border-light-outline-variant dark:divide-dark-outline-variant dark:border-dark-outline-variant">
      {projects.map((project) => (
        <ProjectRow key={project.title} project={project} />
      ))}
    </div>
  );
}
