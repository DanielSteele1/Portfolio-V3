import { TypeAnimation } from 'react-type-animation';
import { LuGithub, LuGraduationCap } from "react-icons/lu";
import { MdEmail } from 'react-icons/md';
import { HiDownload } from "react-icons/hi";
import { FaBlogger, FaGithub, FaLinkedin } from "react-icons/fa6";

import './react-github-calendar.css';
import './React-Bits/GradientText';

import "/node_modules/flag-icons/css/flag-icons.min.css";
import { IoMdPin } from 'react-icons/io';

import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Button } from '@mantine/core';
import { FaArrowRightLong } from 'react-icons/fa6';
import FoldText from './React-Bits/FoldText';
import './React-Bits/Accordion.css';
import ProjectsWidget from './section-projects';
import SkillsMarquee from './SkillsMarquee';
import { GoPerson } from 'react-icons/go';
import Footer from './Footer';

type Props = {
    handleDownloadAndView: (event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
};

const Dashboard = ({ handleDownloadAndView }: Props) => {

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
        >
            <div className="main-container">

                <div className="socials">

                    <div className="socials-top">
                        <img src="/Website_Pic.JPG" alt="Daniel Steele" />
                    </div>

                    <div className="socials-bottom">
                        <span className="dashboard-title"> Socials </span>

                        <div id="social-link">
                            <IoMdPin />
                            <span id="location"> 🇬🇧 Devon, United Kingdom  </span>
                        </div>

                        <Link id="social-link" to="https://www.linkedin.com/in/daniel-steele1" target="_blank" referrerPolicy='no-referrer'>
                            <FaLinkedin />
                            <span> Linkedin </span>
                        </Link>

                        <Link id="social-link" to="https://github.com/DanielSteele1" target="_blank" referrerPolicy='no-referrer'>
                            <LuGithub />
                            <span> Github </span>
                        </Link>

                        <Link id="social-link" to="mailto:dsteele1906@gmail.com" target="_blank" referrerPolicy='no-referrer'>
                            <MdEmail />
                            <span> Email </span>
                        </Link>
                    </div>
                </div>

                <div className="greeting">
                    <div className="landing-area">
                        <div className="landing-greeting">

                            <h1 className="gradient-text">
                                <FoldText
                                    text="Hey, I'm Daniel Steele"
                                    splitBy="char"
                                    hinge="top"
                                    trigger="mount"
                                    duration={1.00}
                                    stagger={0.045}
                                    ease="power3.out"
                                    perspective={700}
                                    creaseShading={0.55}
                                    fontSize={80}
                                    fontWeight={400}
                                />
                            </h1>

                            <TypeAnimation
                                className='type-animation'
                                sequence={[
                                    `Junior TypeScript Developer`,
                                    2000,
                                    'Junior React Developer',
                                    2000,
                                    'Tech Enthusiast',
                                    2000,
                                ]}
                                wrapper="span"
                                speed={10}
                                repeat={Infinity}
                            />

                            <div className="cta-button-container">
                                <Button className="cta-button" id="resume-button"
                                    onClick={handleDownloadAndView}
                                >
                                    <HiDownload /> Download Resume
                                </Button>

                                <Link to="https://www.linkedin.com/in/daniel-steele1/" target="_blank" referrerPolicy='no-referrer'>

                                    <Button className="cta-button">
                                        <FaLinkedin />
                                    </Button>
                                </Link>

                                <Link to="https://github.com/DanielSteele1" target="_blank" referrerPolicy='no-referrer'>

                                    <Button className="cta-button">
                                        <FaGithub />
                                    </Button>
                                </Link>

                            </div>
                        </div>

                        <div className="resume-reduced-container">
                            <div className="socials-reduced">

                                <Link id="social-link" to="https://www.linkedin.com/in/daniel-steele1" target="_blank" referrerPolicy='no-referrer'>
                                    <FaLinkedin />
                                    <span> Linkedin </span>
                                </Link>

                                <Link id="social-link" to="https://github.com/DanielSteele1" target="_blank" referrerPolicy='no-referrer'>
                                    <LuGithub />
                                    <span> Github </span>
                                </Link>

                                <Link id="social-link" to="mailto:dsteele1906@gmail.com" target="_blank" referrerPolicy='no-referrer'>
                                    <MdEmail />
                                    <span> Email </span>
                                </Link>

                                <a id="social-link" href="/Daniel_Steele_Frontend_Developer_CV.pdf" onClick={handleDownloadAndView}>
                                    <HiDownload />
                                    <span> Resume </span>
                                </a>
                            </div>
                        </div>

                    </div>
                </div>


                <div className='dashboard-sections'>

                <div className='section-projects'>

                    <ProjectsWidget />

                </div>

                <div className='section-about'>

                    <div className='carousel-title'>
                        <div>
                            <span className='carousel-heading'> <GoPerson /> About Me</span>
                            <span className='carousel-sub-heading'>
                                Computer Science graduate and frontend developer based in Devon, UK.
                            </span>
                        </div>

                        <Link className='carousel-button' to="/About">
                            Read About Me <FaArrowRightLong />
                        </Link>
                    </div>

                    <SkillsMarquee />

                    <div className='section-abt-mid'> 

                        <div className="socials-top">
                            <img src="/Daniel_Steele.jpg" alt="Daniel Steele" />
                        </div>
                              
                        <div className="project-c-description">
                            My work centres on clear interfaces, thoughtful interactions, and reliable functionality.
                            I’m currently building independent projects and volunteering as a web application developer
                            with FeedUsUp CIC.
                        </div>
                    </div>
                </div>

                <div className='section-bottom'> 
                <div className='section-experience'>

                    <div className='carousel-title'>
                        <div>
                            <span className='carousel-heading'> <LuGraduationCap /> Experience</span>
                            <span className='carousel-sub-heading'>
                                A list of my current and past professional experiences,
                                including my education and current volunteering.
                            </span>
                        </div>

                        <Link className='carousel-button' to="/Experience">
                            View Experience <FaArrowRightLong />
                        </Link>
                    </div>
                </div>

                <div className='section-blog'>

                    <div className='carousel-title'>
                        <div>
                            <div className='carousel-heading'>
                                <FaBlogger /> My Blog
                            </div>
                            <div className='carousel-sub-heading'>
                                Sometimes I'll write about my personal projects, what I've learned, and other topics in computer science.
                            </div>
                        </div>

                        <Link className='carousel-button' to="/Blog">
                            View My Blog <FaArrowRightLong />
                        </Link>
                    </div>
                </div>
            </div>

            <Footer />

            </div>
            </div>
        </motion.div>
    )
}

export default Dashboard;
