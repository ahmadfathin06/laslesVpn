import EigthSection from "../components/sections/EigthSection";
import FifthSection from "../components/sections/FifthSection";
import FourthSection from "../components/sections/FourthSection";
import MainSection from "../components/sections/MainSection";
import Navbar from "../components/sections/Navbar";
import SecondSection from "../components/sections/SecondSection";
import SeventhSection from "../components/sections/SeventhSection";
import SixthSection from "../components/sections/SixthSection";
import ThirdSection from "../components/sections/ThirdSection";
import "../styles/App.css"; // ini seharusnya sudah benar...

function App() {
  return (
    <>
      <Navbar />
      <MainSection />
      <SecondSection />
      <ThirdSection />
      <FourthSection />
      <FifthSection />
      <SixthSection />
      <SeventhSection />
      <EigthSection />
    </>
  );
}

export default App;