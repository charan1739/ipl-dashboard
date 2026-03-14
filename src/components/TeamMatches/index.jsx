import { useParams } from 'react-router'
import './index.css'
import { useEffect, useState } from 'react'
import { ClipLoader } from 'react-spinners'

import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'

const TeamMatches = () => {
  const [teamDetails, setTeamDetails] = useState({})
  const [recentMatches, setRecentMatches] = useState([])
  const [latestMatch, setLatestMatch] = useState({})
  const [loading,isLoading] = useState(true)

  const { id } = useParams()

  useEffect(() => {
    const fetchData = async () => {
      const url = `https://apis.ccbp.in/ipl/${id}`
      const response = await fetch(url)
      const data = await response.json()

      setTeamDetails(data)
      setRecentMatches(data.recent_matches)
      setLatestMatch(data.latest_match_details)
      isLoading(false)
    }

    fetchData()
  }, [id])

  return (
    loading ? (<div data-testid="loader"><ClipLoader color='#ffffff' size={50}/></div>)
    :(<div className={`team-match-container bg-${id.toUpperCase()}`}>
      <img
        src={teamDetails.team_banner_url}
        className='team-banner'
        alt="team banner"
      />
      <p className='latest-match-heading'>Latest Matches</p>

      <LatestMatch matchDetails={latestMatch} />

      <ul className='match-cards-container'>
        {recentMatches.map(each => (
          <MatchCard key={each.id} recentMatch={each} />
        ))}
      </ul>
    </div>)
  )
}

export default TeamMatches
