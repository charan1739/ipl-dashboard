import { Link } from 'react-router'
import './index.css'

const TeamCard = ({team}) => {
  const {id,name, team_image_url} = team

  return (
    <Link to={`/team-matches/${id}`}>
      <li className="team-card">
        <img src={team_image_url} alt={name} className="team-logo" />
        <p className="team-name">{name}</p>
      </li>
    </Link>
  )
}

export default TeamCard
