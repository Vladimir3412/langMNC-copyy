
import ServicesBlock from "./components/ServicesBlock/ServicesBlock";
import About from "./components/AboutMe/About";
import Mainpage from "./components/mainpage";
import Points from "./components/ServicePoints/points";
import Reviews from "./components/ReviewsClients/Reviews";
import Comfortable from "./components/Comfortable/Comfortable";
import Faq from "./components/FAQ/Faq";
import KoolFile from "./components/Last/KoolFile";
import Footer from "./components/Footer/Footer";






export default function Home() {
  return (
    <>
      <Mainpage/>

      <div className="bg-white/5">
        <ServicesBlock />
        <About/>
      </div>

      <div className="bg-[#F5F5F5] h-[590px] ">
        <Points/>
      </div>
      <div className="bg-[#FFFFFF]">
      <Reviews />
      </div>
      <div className="bg-[#F5F5F5] h-[700px] ">
        <Comfortable />
      </div>
      <div className="h-[644px]">

      <Faq/>
      </div>
      <div className="bg-[#F5F5F5] mt-3">

      <KoolFile/>
      </div>
      <div className="bg-[#040615]">

      <Footer/>
      </div>



    
      </>
  );
}
