import ProjectCard from "./ProjectCard";
import projects from "./projects";

function ProjectList(){
return (
    <>
    <h2>Project List</h2>
    <div style= {{display:"flex", gap:"20px", justifyContent:"center", flexWrap:"wrap"}}>
      {projects.map((project,index)=>(
            <ProjectCard
                key={index}
                title={project.title}
                description={project.description}
                githubLink={project.githubLink}
                liveLink={project.liveLink}
            />
      ))}
    </div>
    </>
);
}
export default ProjectList;