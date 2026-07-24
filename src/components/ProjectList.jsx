import ProjectCard from "./ProjectCard";

function ProjectList(){
    const projects = [
        {title:"Notes App", description:"A simple and user-friendly note-taking application built with React. Users can create, edit, and delete notes while keeping their ideas organized in one place."}, 
        {title:"To-do List", description:"A task management application that helps users organize their daily activities. It allows adding, updating, completing, and deleting tasks with an easy-to-use interface."}
    ];


return (
    <>
    <h2>Project List</h2>
    <div style= {{display:"flex", gap:"20px", justifyContent:"center", flexWrap:"wrap"}}>
      {projects.map((project,index)=>(
            <ProjectCard
            key={index}
            title={project.title}
            description={project.description}/>
      ))}
    </div>
    </>
);
}
export default ProjectList;