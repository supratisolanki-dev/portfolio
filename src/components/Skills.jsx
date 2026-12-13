function Skills(){

    const skills= ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3','Git & GitHub', 'REST API (fetch)', 'React Router', 'localStorage', 'Vercel',];

    return(
        <div style={{padding:"20px", textAlign:"center"}}>
            <h2>Skills</h2>
            <ul style={{listStyle:'none', padding: 0, display:'flex',gap:'15px', justifyContent:'center', flexWrap:'wrap'}}>
                {skills.map((skill,index)=>(
                    <li key={index} style={{border:'1px solid gray', padding:'8px 16px', borderRadius:'20px'}}>
                        {skill}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Skills