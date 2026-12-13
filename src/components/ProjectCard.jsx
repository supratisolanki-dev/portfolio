function ProjectCard(props){
    return(
        <div className="project-card">
        <h3>{props.title}</h3>
        <p>{props.description}</p>
        <div className="card-buttons">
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