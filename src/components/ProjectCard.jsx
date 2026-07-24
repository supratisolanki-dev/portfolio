function ProjectCard(props){
    return(
        <div style={{ 
            border:'2px solid gray', 
            padding: '15px', 
            margin:'10px', 
            borderRadius:'8px', 
            width: '250px'
        }}>
        <h3>{props.title}</h3>
        <p>{props.description}</p>
        <div style={{display:'flex', gap:'10px', justifyContent:'center'}}>
            <a href={props.githubLink} target="_blank" rel="noopener noreferrer">
                <button>View Code</button>
            </a>
            <a href={props.liveLink} target="_blank" rel="noopener noreferrer">
                <button>Live Demo</button>
            </a>
        </div>
        </div>
    );
}

export default ProjectCard;