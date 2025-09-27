
import ServicesBlock from "./components/ServicesBlock/ServicesBlock";
import About from "./components/AboutMe/About";
import Mainpage from "./components/mainpage";
import Points from "./components/ServicePoints/points";


export default function Home() {
  return (
    <>
      <Mainpage/>

      <div className="bg-white/5">
        <ServicesBlock />
        <About/>
      </div>

      <div className="bg-[#F5F5F5] h-[590px]">
        <Points/>
      </div>
     
      </>
  );
}
