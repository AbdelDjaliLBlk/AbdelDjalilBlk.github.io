import "./Skills.css";

import {
FaHtml5,
FaCss3Alt,
FaJs,
FaPython,
FaGitAlt,
FaGithub,
FaFigma,
FaNodeJs,
FaJava,
FaReact
} from "react-icons/fa";

import {
SiUnity,
SiTailwindcss,
SiFirebase,
SiMysql,
SiPhp,
SiExpress,
SiMongodb
} from "react-icons/si";

function Skills(){

return(

<div className="skills">
<div className="skills-slider">
<div className="skills-track">

<FaHtml5/>
<FaCss3Alt/>
<FaJs/>
<FaReact/>

<FaJava/>
<SiMysql/>
<SiPhp/>

<FaNodeJs/>
<SiExpress/>
<SiMongodb/>

<FaGitAlt/>
<FaGithub/>
<FaFigma/>

<SiUnity/>
<SiTailwindcss/>
<SiFirebase/>

</div>

</div>

</div>

)

}

export default Skills;