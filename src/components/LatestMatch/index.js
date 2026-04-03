// src/components/LatestMatch/index.js
import './index.css'

const LatestMatch = props => {
  const {matchDetails} = props

  return (
    <div className="latest-match">
      {/* Top section */}
      <div className="latest-match-top">
        <p className="competing-team">{matchDetails.competingTeam}</p>
        <p className="match-date">{matchDetails.date}</p>
        <p className="match-venue">{matchDetails.venue}</p>
        <p className="match-result">{matchDetails.result}</p>
      </div>

      {/* Team logo */}
      <img
        src={matchDetails.competingTeamLogo}
        alt={`latest match ${matchDetails.competingTeam}`}
        className="latest-logo"
      />

      <div className="latest-match-details">
        <p className="match-details-label">First Innings</p>
        <p className="match-details-value">{matchDetails.firstInnings}</p>

        <p className="match-details-label">Second Innings</p>
        <p className="match-details-value">{matchDetails.secondInnings}</p>

        <p className="match-details-label">Man Of The Match</p>
        <p className="match-details-value">{matchDetails.manOfTheMatch}</p>

        <p className="match-details-label">Umpires</p>
        <p className="match-details-value">{matchDetails.umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
