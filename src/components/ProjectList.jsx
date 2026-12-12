import ProjectCard from "./ProjectCard";

function ProjectList(){
    const projects = [
        {
        title:"Notes App", 
        description:"A simple and user-friendly note-taking application built with React. Users can create, edit, and delete notes while keeping their ideas organized in one place.",
        githubLink: "https://github.com/supratisolanki-dev/notes-app",
        liveLink: "https://notes-app-beta-eight-58.vercel.app/"
        }, 
            
        {
        title:"To-do List", 
        description:"A task management application that helps users organize their daily activities. It allows adding, updating, completing, and deleting tasks with an easy-to-use interface.",
        githubLink: "https://github.com/supratisolanki-dev/todo-app",
        liveLink: "https://todo-app-tb6i.vercel.app/"
        },
        {
        title: "Weather App",
        description: "A real-time weather application that fetches live weather data using the OpenWeatherMap API. Users can search any city to view current temperature, conditions, and weather icons.",
        githubLink: "https://github.com/supratisolanki-dev/weather-app",
        liveLink: "https://weather-app-omega-rust-74.vercel.app/"
        },
        {
        title: "Expense Tracker",
        description: "An expense tracking app with a calendar view. User can add and delete expenses by date, see daily and monthly totals, and data is saved in the browser using localStorage.",
        githubLink: "https://github.com/supratisolanki-dev/expense-tracker",
        liveLink:"https://expense-tracker-psi-henna-70.vercel.app/"
        },
    ];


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