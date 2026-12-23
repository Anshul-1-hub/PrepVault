import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import DashboardPage from './pages/DashboardPage'
import ExperiencesPage from './pages/ExperiencesPage'
import IndividualExperiencePage from './pages/IndividualExperiencePage'
import QuestionPage from './pages/QuestionPage'
import ResourcesPage from './pages/ResourcesPage'
import DrivesPage from './pages/DrivesPage'
import IndividualDrivePage from './pages/IndividualDrivePage'
import NotFoundPage from './pages/NotFoundPage'
import CreateExperiencePage from './pages/CreateExperiencePage'
import CreateQuestionPage from './pages/CreateQuestionPage'
import CreateResourcePage from './pages/CreateResourcePage'
import CreateDrivePage from './pages/CreateDrivePage'
import LandingPage from './pages/LandingPage'
import Navbar from './components/Navbar'
import Container from './components/Container'

function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Container>
          <Routes>
            <Route path="/" element={<LandingPage />}/>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path='/experiences' element={<ExperiencesPage />} />
            <Route path="/experiences/:blogId" element={<IndividualExperiencePage />} />
            <Route path='/experiences/new' element={<CreateExperiencePage />} />
            <Route path='/questions' element={<QuestionPage />} />
            <Route path='/questions/new' element={<CreateQuestionPage />} />
            <Route path='/resources' element={<ResourcesPage />} />
            <Route path='/resources/new' element={<CreateResourcePage />} />
            <Route path='/drives' element={<DrivesPage />}/>
            <Route path='/drives/:driveId' element={<IndividualDrivePage />} />
            <Route path='/drives/new' element={<CreateDrivePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Container>
      </BrowserRouter>
    </>
  )
}

export default App
