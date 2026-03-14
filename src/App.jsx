import {Route, Routes} from 'react-router'
import './App.css'
import Home from './components/Home'
import NotFound from './components/NotFound'
import TeamMatches from './components/TeamMatches'

const App = () => (
  <>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="*" element={<NotFound />} />
      <Route path="/team-matches/:id" element={<TeamMatches />} />
    </Routes>
  </>
)

export default App
