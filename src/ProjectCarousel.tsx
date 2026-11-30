import { Link } from "react-router";
import { ProjectCardProps } from "./ProjectCard";


interface CarouselProps {

    project: ProjectCardProps;
    
}

function ProjectCarousel ({project}:CarouselProps) {

    return (

        <Link to="./Projects" className="project-carousel">
                <img src={project.src} className="project-c-img" />

                <div className="project-c-info">

                <div className="project-c-name">
                         {project.title}
                </div>

                 <div className="project-c-tags">
                    {project.tags.map((tag) => (

                    <div className="c-tag"> {tag.name} </div>
                    ))}

                </div>

                <div className="project-c-description">
                    {project.description}
                </div>

                </div>
        </Link>
    )
}

export default ProjectCarousel;