import projects from "./projects";

function About(){
    const countProjects = projects.length;
    const projectNames = projects.map((project) => project.title).join(', ');
    return (
        <div style={{padding:"20px",textAlign:"center"}}>
        <h2>About Me</h2>
        <p>
            I build React apps and have deployed {countProjects} projects, <br/> 
            such as { projectNames}.<br/>
            I enjoy turning ideas into working features, one small step at a time.
        </p>
        </div>
    );
}

export default About