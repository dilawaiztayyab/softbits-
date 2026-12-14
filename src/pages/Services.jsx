import Accordin from "../component/services/Accordin";
import CreativeDesign from "../component/services/CreativeDesign";
import CustomerReviews from "../component/services/CustomerReviews";
import DesignProcess from "../component/services/DesignProcess";
import DesignServices from "../component/services/DesignServices";
import Graphics from "../component/services/Graphics";
import Hero from "../component/services/Hero";
import HireDevelopers from "../component/services/HireDevelopers";

function Services(){
    return(

        <>
        <Hero></Hero>
        <Graphics></Graphics>
        <DesignServices></DesignServices>
        <CreativeDesign></CreativeDesign>
        <DesignProcess></DesignProcess>
        <CustomerReviews></CustomerReviews>
        <HireDevelopers></HireDevelopers>
        <Accordin></Accordin>
        </>
    )
}
export default Services;