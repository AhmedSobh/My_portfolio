import React, { useRef } from "react";
import "../style/style.css";
import DentellaVideo from "../imgs/imgs/Dentella.mp4"
import NtfsVideo from "../imgs/imgs/Ntfs.mp4"
import RestaurantVideo from "../imgs/imgs/Rest.mp4"
import ShadowrealmVideo from "../imgs/imgs/ShadowrealmVideo.MP4"
import RollDiceVideo from "../imgs/imgs/RollDiceVideo.MP4"
import ResultSummaryVideo from "../imgs/imgs/ResultSummaryVideo.MP4"
import GuessNumberVideo from "../imgs/imgs/GuessNumberVideo.MP4"
import ExtensionsListVideo from "../imgs/imgs/ExtensionsListVideo.MP4"
const ProjectCard = ({ title, description, video, gitHub, Demo }) => {
    const videoRef = useRef(null);

    const handleMouseEnter = async () => {
        try {
            if (videoRef.current) {
                await videoRef.current.play();
            }
        } catch (error) {
            console.error("Error playing video:", error);
        }
    };

    const handleMouseLeave = () => {
        if (videoRef.current && !videoRef.current.paused) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
        }
    };
    return (
        <div className="content container-fluid">
            <div className="left">
                <h1>{title}</h1>
                <h3>{description}</h3>
                <div className="btn-group">
                    <a href={gitHub} target="blank"><button className="btn-demo">Visit GitHub</button></a>
                    <a href={Demo} target="blank"><button className="btn-demo">Visit Demo</button></a>

                </div>
            </div>
            <div className="right">
                <div className="project-video-container"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}>
                    <div className="video-overlay">
                        <span>Hover to Play</span>
                    </div>
                    <video className="project-video" muted ref={videoRef}>
                        <source src={video} type="video/mp4" />
                    </video>
                </div>
            </div>
        </div>
    );
};

const Projects = () => {
    return (
        <div id="projects" className="projects">
            <div className="main-title">My Projects</div>
            <ProjectCard
                title="Dentella"
                gitHub="https://github.com/AhmedSobh/DentellaApp2.git"
                Demo="https://dentella-app2.vercel.app/"
                video={DentellaVideo}
                description="Dentella is a platform designed to provide job opportunities for dental students, enabling them to connect with patients and offer low-cost or free treatments to help them pass their practical exams. Key features include allowing students to submit articles to aid patients, enabling patients to post requests for student assistance"
            />
            <ProjectCard
                title="Restaurant"
                gitHub="https://github.com/AhmedSobh/Restaurant.git"
                Demo="https://restaurant-ochre-ten.vercel.app/"
                video={RestaurantVideo}
                description=" created a restaurant website that showcases popular dishes and their prices. Users can log in to access additional features like adding dishes to their favorites and purchasing them. The main page highlights the most popular items, providing an engaging browsing experience."
            />
            <ProjectCard
                title="NFTs"
                gitHub="https://github.com/AhmedSobh/NFTs-.git"
                Demo="https://ntfs-mauve.vercel.app/"
                video={NtfsVideo}
                description="I created a project that displays popular NFT images and their prices. The main page includes sections for pages, portfolio, shop, and blog, along with user statistics and total sales figures. Users can view and place bids on NFTs from this collection. The goal is to provide an engaging and informative platform for NFT enthusiasts."
            />
            <ProjectCard
                title="Shadowrealm Game"
                gitHub="https://github.com/AhmedSobh/Shadowrealm_Game.git"
                Demo="https://shadowrealm-game.vercel.app/"
                video={ShadowrealmVideo}
                description="Coming soon... 🔮"
            />

            <ProjectCard
                title="Extensions List"
                gitHub="https://github.com/AhmedSobh/Extensions_List.git"
                Demo="https://extensions-list-delta.vercel.app/"
                video={ExtensionsListVideo}
                description="A simple, organized list showcasing useful extensions with quick access."
            />

            <ProjectCard
                title="Result Summary"
                gitHub="https://github.com/AhmedSobh/Result-Summary.git"
                Demo="https://result-summary-tau.vercel.app/"
                video={ResultSummaryVideo}
                description="A creative result summary design that can also be adapted for login and register pages."
            />

            <ProjectCard
                title="Roll Dice"
                gitHub="https://github.com/YourUserName/Roll-Dice.git"
                Demo="https://roll-dice-cyan.vercel.app/"
                video={RollDiceVideo}
                description="A fun dice game where you aim to reach 100 points—but matching two rolls in a row resets your score."
            />

            
            <ProjectCard
                title="Guess Number"
                gitHub="https://github.com/AhmedSobh/Guess-Number.git"
                Demo="https://guess-number-gamma-sage.vercel.app/"
                video={GuessNumberVideo}
                description="A simple guessing game where you try to find the secret number with a decreasing score each wrong guess."
            />

        </div>
    );
};

export default Projects;
