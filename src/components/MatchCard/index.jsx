import "./index.css"

const MatchCard = props => {
  const {recentMatch} = props
  if(!recentMatch) return null
  const {
    result,
    competing_team,
    competing_team_logo,
    match_status
  } = recentMatch

  return(
      <li className="match-card">
          <img src={competing_team_logo} className="competing-team-logo" alt={`competing team ${competing_team}`}/>
          <p className="competing-team-name">{competing_team}</p>
          <p className="result">{result}</p>
          <p className={`match-status match-${match_status}`}>{match_status}</p>
      </li>
  )
}

export default MatchCard