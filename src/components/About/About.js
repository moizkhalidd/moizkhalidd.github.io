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
import Achievements from "./Achievements";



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
              

         <Achievements />
              
       </Container>
     </Container>
   );
 }

 export default About;
