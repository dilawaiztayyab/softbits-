import Hero from "../component/home/Hero";
import Services from "../component/home/Servics";
import About from "../component/home/About";
import ImageRow from "../component/home/ImageRow";
import Reviews from "../component/home/Reviews";
import CaseStudy from "../component/home/CaseStudy";
import Team from "../component/home/Team";
import DevelopmentApproach from "../component/home/DevelopmentApproach";
import Resources from "../component/home/Resources"
import HireDevelopers from "../component/home/HireDevelopers";


function Home (){

    return(
    <>
        <Hero></Hero>
        <Services></Services>
        <About></About>
        <ImageRow></ImageRow>
        <Reviews></Reviews>
        <CaseStudy></CaseStudy>
        <Team></Team>
        <DevelopmentApproach></DevelopmentApproach>
        <Resources></Resources>
        <HireDevelopers></HireDevelopers>
    
     </>

    )
}


export default Home;