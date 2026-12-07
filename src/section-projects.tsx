import projectsData from './projects.json';

import '@mantine/core/styles.css';
import '@mantine/carousel/styles.css';

import { Carousel } from '@mantine/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { useRef } from 'react';
import './section-projects.css';
import ProjectCarousel from './ProjectCarousel';
import { FaArrowRightLong } from 'react-icons/fa6';
import { Link } from 'react-router';
import { FaFolder } from 'react-icons/fa';

function ProjectsWidget() {

    const autoplay = useRef(Autoplay({ delay: 5000 }));

    return(
        <section className="projects-widget">

            <div className='carousel-title'>   
            <div> 

             <span className='carousel-heading'> <FaFolder /> Personal Projects </span>
             <span className='carousel-sub-heading'> My list of deployed apps i've worked on over the last few years. </span> 
            
             </div>   

             <Link className="carousel-button" to="./Projects"> View All Projects <FaArrowRightLong /> </Link>

            </div>

            <Carousel 
            withIndicators 
            height={650}
            slideGap={{ base: 0, sm: 'lg' }}
            slideSize={{ base: '100%', sm: '100%', md: '100%', xl: '45%' }}
            classNames={{
                root: 'projects-widget-carousel',
                control: 'projects-widget-carousel-control',
                indicators: 'projects-widget-carousel-indicators',
                indicator: 'projects-widget-carousel-indicator',
            }}
            
            plugins={[autoplay.current]}
            onMouseEnter={autoplay.current.stop}
            onMouseLeave={() => autoplay.current.play() }
            > 

            {projectsData.map((project) => (

                <Carousel.Slide key={project.title} className='project-slide'> 
                 <ProjectCarousel project={project}/>
                </Carousel.Slide>
            ))}

            </Carousel>
        </section>
    )
}

export default ProjectsWidget;