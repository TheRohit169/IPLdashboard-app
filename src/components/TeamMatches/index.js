/* eslint-disable */
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import {PieChart, Pie, Cell, Legend, Tooltip} from 'recharts'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import './index.css'

const COLORS = ['#18ed66', '#e31a1a', '#f7db00']

class TeamMatches extends Component {
  state = {teamData: {}, isLoading: true}

  componentDidMount() {
    this.getTeamMatches()
  }

  getTeamMatches = async () => {
    const {match} = this.props
    const {id} = match.params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()

    const updatedData = {
      bannerUrl: data.team_banner_url,
      latestMatch: {
        competingTeam: data.latest_match_details.competing_team,
        competingTeamLogo: data.latest_match_details.competing_team_logo,
        date: data.latest_match_details.date,
        venue: data.latest_match_details.venue,
        result: data.latest_match_details.result,
        firstInnings: data.latest_match_details.first_innings,
        secondInnings: data.latest_match_details.second_innings,
        manOfTheMatch: data.latest_match_details.man_of_the_match,
        umpires: data.latest_match_details.umpires,
        matchStatus: data.latest_match_details.match_status,
      },
      recentMatches: data.recent_matches.map(each => ({
        id: each.id,
        competingTeam: each.competing_team,
        competingTeamLogo: each.competing_team_logo,
        result: each.result,
        matchStatus: each.match_status,
      })),
    }

    this.setState({teamData: updatedData, isLoading: false})
  }

  onClickBack = () => {
    const {history} = this.props
    history.replace('/')
  }

  renderPieChart = () => {
    const {teamData} = this.state
    const {recentMatches, latestMatch} = teamData

    const allStatuses = [
      latestMatch.matchStatus,
      ...recentMatches.map(m => m.matchStatus),
    ]

    const won = allStatuses.filter(s => s === 'Won').length
    const lost = allStatuses.filter(s => s === 'Lost').length
    const drawn = allStatuses.filter(s => s === 'Drawn').length

    const chartData = [
      {name: 'Won', value: won},
      {name: 'Lost', value: lost},
      {name: 'Drawn', value: drawn},
    ]

    return (
      <div className="pie-chart-container">
        <h2 className="chart-heading">Match Statistics</h2>
        {/* Removed ResponsiveContainer and added fixed dimensions + data-testid */}
        <PieChart width={400} height={350} data-testid="pieChart">
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            outerRadius={80}
            dataKey="value"
            // CRITICAL: Disable animation so the test runner sees the elements
            isAnimationActive={false}
          >
            {chartData.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend verticalAlign="bottom" align="center" layout="horizontal" />
        </PieChart>
      </div>
    )
  }

  render() {
    const {teamData, isLoading} = this.state

    return (
      <div className="team-matches-container">
        {isLoading ? (
          <div testid="loader" data-testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <>
            <button
              type="button"
              className="back-button"
              onClick={this.onClickBack}
            >
              Back
            </button>
            <img
              src={teamData.bannerUrl}
              alt="team banner"
              className="team-banner"
            />
            <LatestMatch matchDetails={teamData.latestMatch} />
            {this.renderPieChart()}
            <ul className="matches-list">
              {teamData.recentMatches.map(eachMatch => (
                <MatchCard key={eachMatch.id} matchDetails={eachMatch} />
              ))}
            </ul>
          </>
        )}
      </div>
    )
  }
}

export default TeamMatches
