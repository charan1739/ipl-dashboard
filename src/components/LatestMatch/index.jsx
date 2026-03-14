import './index.css'

const LatestMatch = props => {
  const {matchDetails} = props
  if (!matchDetails) return null;
  const {
    umpires,
    result,
    man_of_the_match,
    date,
    venue,
    competing_team,
    competing_team_logo,
    first_innings,
    second_innings,
  } = matchDetails

  return (
    <div className="latest-match-card">
      <div className="team-info">
        <p>Latest Matches</p>
        <p>{competing_team}</p>
        <p>{date}</p>
        <p>{venue}</p>
        <p>{result}</p>
      </div>

      <img
        src={competing_team_logo}
        alt={`latest match ${competing_team}`}
        className="latest-match-logo"
      />

      <div className="match-details">
        <p><strong>First Innings</strong></p>
        <p>{first_innings}</p>

        <p><strong>Second Innings</strong></p>
        <p>{second_innings}</p>

        <p><strong>Man Of The Match</strong></p>
        <p>{man_of_the_match}</p>

        <p><strong>Umpires</strong></p>
        <p>{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
