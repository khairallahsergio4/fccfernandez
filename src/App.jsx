import './App.css'
import { Routes, Route } from 'react-router-dom'
import Welcome from './Components/Welcome.jsx'
import NavBar from './Components/NavBar/NavBar.jsx'
import Footer from './Components/Footer/Footer.jsx'
import Home from './Components/Home/Home.jsx'
import Who from './Components/Foundation/Who.jsx'
import History from './Components/Foundation/History.jsx'
import Volunteers from './Components/Foundation/Volunteers.jsx'
import Garden from './Components/Foundation/Garden.jsx'
import Administration from './Components/Foundation/Administration.jsx'
import Institutional from './Components/School/Institutional.jsx'
import Offer from './Components/School/Offer.jsx'
import Teachers from './Components/School/Teachers.jsx'
import Registration from './Components/School/Registration.jsx'
import RedesButton from './Components/Home/RedesButton.jsx'
import Honey from './Components/Products/Honey.jsx'
import Energies from './Components/Products/Energies.jsx'
import ScrollToTop from './Components/ScrollToTop.jsx'
import Tourism from './Components/Foundation/parts/Tourism.jsx'
import ContactSection from './Components/Contact/ContactSection.jsx'
import DonateSection from './Components/Donate/DonateSection.jsx'
import ContactSchool from './Components/School/ContactSchool.jsx'
import CircularLetters from './Components/Foundation/CircularLetters.jsx'


function App() {
  

  return (
    <>
    <ScrollToTop/>
    <NavBar/>
    <main className="site-main">
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/home" element={<Home />} />
      <Route path="/who" element={<Who/>} />
      <Route path="/circular" element={<CircularLetters/> } />
      <Route path="/history" element={<History/>} />
      <Route path="/volunteers" element={<Volunteers/>} />
      <Route path="/garden" element={<Garden/>} />
      <Route path="/administration" element={<Administration/>}/>
      <Route path="/tourism" element={<Tourism/> } />


      <Route path="/institutional" element={<Institutional/>} />
      <Route path="/offer" element={<Offer/>} />
      <Route path="/teachers" element={<Teachers/>} />
      <Route path="/registration" element={<Registration/>} />
      <Route path="/contactschool" element={<ContactSchool/> } />



      <Route path="/honey" element={<Honey/>} />
      <Route path="/energies" element={<Energies/>} />
      

      <Route path="/contact" element={<ContactSection/>} />
      <Route path="/donate" element={<DonateSection/>} />







    </Routes>
    </main>
    <RedesButton/>
    <Footer/>
    </>
  )
}

export default App
