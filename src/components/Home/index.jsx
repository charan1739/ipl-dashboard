import {useEffect, useState} from 'react'
import TeamCard from '../TeamCard'
import './index.css'
import { ClipLoader } from 'react-spinners'

const Home = () => {
  const [teams, setTeams] = useState([])
  const[loading,isLoading] = useState(true)

  useEffect(() => {
    const getTeams = async () => {
      const response = await fetch('https://apis.ccbp.in/ipl')
      const data = await response.json()
      setTeams(data.teams)
      isLoading(false)
    }
    getTeams()
  }, [])

  return (
    <div className="home-bg">
      <div className="ipl-header">
        <img
          src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
          alt="ipl logo"
          className="ipl-logo"
        />
        <h1 className="dashboard-heading">IPL Dashboard</h1>
      </div>
     {loading ? (<div data-testid="loader"><ClipLoader color="#ffffff" size={50} /></div>) :(<ul className="teams-list">
        {teams.map(each => (
          <TeamCard key={each.id} team={each} />
        ))}
      </ul>)}
    </div>
  )
}

export default Home
