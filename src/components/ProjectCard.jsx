function ProjectCard(props){
    return(
        <div style={{border:'2px solid gray', padding: '15px', margin:'10px', borderRadius:'8px', width: '250px'}}>
        <h3>{props.title}</h3>
        <p>{props.description}</p>
        </div>
    );
}

export default ProjectCard;