import Perfiles from './assets/components/Perfiles'
import './App.css'

const App = () => {

  return (
    <>
      <Perfiles userName='@sam_cyber' profession='Fullstack Developer' completeModules={1} isActive />
      <Perfiles userName='@alex_dev92' profession='Financial Analyst' completeModules={5} isActive />
      <Perfiles userName='@mariah_fin' profession='Architect' completeModules={2} isActive />
      <Perfiles userName='@lucas_arch' profession='Product Designer' completeModules={1} isActive />
      <Perfiles userName='@sofia_ux' profession='Data Scientist' completeModules={1} isActive />
      <Perfiles userName='@marcus_data' profession='Digital Marketing Specialist' completeModules={1} isActive />
      <Perfiles userName='@elena_mkt' profession='Cloud Engineer' completeModules={2} isActive />
      <Perfiles userName='@david_ops' profession='Cybersecurity Analyst' completeModules={3} isActive />
    </>
  )
}

export default App