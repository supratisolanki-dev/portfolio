import {useRef} from 'react';
import ProjectCard from "./ProjectCard";
import projects from "./projects";

function ProjectList(){
    const slideRef = useRef(null);

    function scrollSlider(direction){
        slideRef.current.scrollBy({left:direction * 280, behavior:'smooth'});
    }
return (
    <>
    <h2>Project List</h2>
    <div style= {{display:"flex", alignItems:'center', gap:"8px", justifyContent:"center"}}>
        <button onClick={()=> scrollSlider(-1)}>&lt;</button>

        <div 
            ref={slideRef}
            style={{
            display:'flex',
            gap:'20px',
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            maxWidth:'900px',
            padding: '10px',
            scrollbarWidth: 'none',
            }}>
            {projects.map((project,index)=>(
            <div key={index} style={{flex:'0 0 auto', scrollSnapAlign:'start'}}>
                <ProjectCard
                    key={index}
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