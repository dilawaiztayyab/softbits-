import BlogArticle from "../component/blog/BlogArticle";
import Hero from "../component/blog/Hero";
import HireDevelopers from "../component/blog/HireDevelopers";
import ContactSection from "../component/contact/ContactSection";

function Blog(){
    return(
        <>
       <Hero></Hero> 
       <BlogArticle></BlogArticle>
       <HireDevelopers></HireDevelopers>
       <ContactSection></ContactSection>
        </>
    )
}
export default Blog;