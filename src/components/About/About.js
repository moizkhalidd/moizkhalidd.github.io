import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Particle from "../Particle";
import Github from "./Github";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import me from "../../Assets/me.png";
import Toolstack from "./Toolstack";
import teach from "../../Assets/teach.png";
import wwf from "../../Assets/wwf.png";
import stan from "../../Assets/stanford.png";
import penn from "../../Assets/penn.png";
import usefp from "../../Assets/usefp.png";
import uni from "../../Assets/Uni.png";
import turing from "../../Assets/turing.png";
import pk from "../../Assets/pk.png";
import zayed from "../../Assets/zayed.png";
import Publications from "./Publications";
import Experiences from "./Experiences";



 function About() {
   return (
     <Container fluid className="about-section" style={{ zIndex: 0 }}>
       <Particle />
       <Container>
         <Row style={{ justifyContent: "center", padding: "10px" }}>
           <Col
             md={7}
             style={{
               justifyContent: "center",
               paddingTop: "30px",
               paddingBottom: "50px",
             }}
           >
             <h1 style={{ fontSize: "2.1em", paddingBottom: "20px" }}>
               Get to know <strong className="purple">ME</strong>
             </h1>
             <Aboutcard />
           </Col>
           <Col
             md={5}
             style={{ paddingTop: "10px", paddingBottom: "50px" }}
             className="about-img"
           >
             <img src={me} alt="about" className="img-fluid" />
           </Col>
         </Row>



         <Publications />    

              
              
         <Experiences />
              

         <h1 className="project-heading">
           <strong className="purple">Academic Achievements</strong>
         </h1>

         <Row style={{ justifyContent: "center", padding: "10px" }}>
           <Col
             md={7}
             style={{
               justifyContent: "center",
               paddingTop: "30px",
               paddingBottom: "50px",
             }}
           >
             <h1 style={{ fontSize: "2.1em", paddingBottom: "20px" }}>
              Machine Learning Specialization
             </h1>
             <p style={{ textAlign: "justify" }}>
              Completed a specialization course by Stanford University and DeepLearning.AI, gaining in-depth knowledge of supervised and unsupervised machine learning. The course focused primarily on regression and classification models, covering both theory and practical implementation.
             </p>  
           </Col>
           <Col
             md={5}
             style={{ paddingTop: "30px", paddingBottom: "20px" }}
             className="about-img"
           >
             <img src={stan} alt="about" className="img-fluid" />
           </Col>
         </Row>
              
             <Row style={{ justifyContent: "center", padding: "10px" }}>
           <Col
             md={7}
             style={{
               justifyContent: "center",
               paddingTop: "30px",
               paddingBottom: "50px",
             }}
           >
             <h1 style={{ fontSize: "2.1em", paddingBottom: "20px" }}>
              Engineering Summer Academy at Penn (ESAP) Program
             </h1>
             <p style={{ textAlign: "justify" }}>
              I was selected for the ESAP program by UPenn in the Nanotechnology course and with that I was awarded a 97% scholarship for the whole program.
             </p>  
           </Col>
           <Col
             md={5}
             style={{ paddingTop: "40px", paddingBottom: "50px" }}
             className="about-img"
           >
             <img src={penn} alt="about" className="img-fluid" />
           </Col>
         </Row>  

           <Row style={{ justifyContent: "center", padding: "10px" }}>
           <Col
             md={7}
             style={{
               justifyContent: "center",
               paddingTop: "30px",
               paddingBottom: "50px",
             }}
           >
             <h1 style={{ fontSize: "2.1em", paddingBottom: "20px" }}>
              Competitive College Club (CCC) at United States Educational Foundation in Pakistan (USEFP)
             </h1>
             <p style={{ textAlign: "justify" }}>
             Selected from across Pakistan for the highly competitive CCC program by USEFP, designed for high school students in the top 10% of their class with strong extracurricular achievements. During the program, I engaged in volunteering and team-building activities while participating in intensive cohort advising sessions.
             </p>
           </Col>
           <Col
             md={5}
             style={{ paddingTop: "40px", paddingBottom: "50px" }}
             className="about-img"
           >
             <img src={usefp} alt="about" className="img-fluid" />
           </Col>
         </Row>  
       </Container>
     </Container>
   );
 }

 export default About;
