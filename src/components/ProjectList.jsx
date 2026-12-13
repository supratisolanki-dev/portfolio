import {useRef} from 'react';
import ProjectCard from "./ProjectCard";
import projects from "./projects";
import './ProjectList.css';

function ProjectList(){
    const slideRef = useRef(null);

    function scrollSlider(direction){
        slideRef.current.scrollBy({left:direction * 280, behavior:'smooth'});
    }
return (
    <>
    <h2>Project List</h2>
    <div className="slider-row">
        <button onClick={()=> scrollSlider(-1)}>&lt;</button>

        <div ref={slideRef} className="slider">
            {projects.map((project,index)=>(
            <div key={index} className="slide">
                <ProjectCard
                    title={project.title}
                    description={project.description}
                    githubLink={project.githubLink}
                    liveLink={project.liveLink}
                />
            </div>
          ))}
        </div>
        <button onClick={()=> scrollSlider(1)}> &gt;</button>
    </div>
    </>
);
}
export default ProjectList;