import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login/Login";
import Home from "./pages/Home/Home";

import CreateTournament from "./pages/Tournament/CreateTournament";
import MyCricket from "./pages/MyCricket/MyCricket";
import Teams from "./pages/Tournament/Teams";
import ScheduleMatch from "./pages/Match/ScheduleMatch";
import ScheduledMatches from "./pages/Tournament/ScheduledMatches";
import Contact from "./pages/Contact/Contact";
import StartMatch from "./pages/Umpire/StartMatch";
import Toss from "./pages/Umpire/Toss";
import SelectPlayers from "./pages/Umpire/SelectPlayers";
import Scoring from "./pages/Umpire/Scoring";
import Result from "./pages/Umpire/Result";
import UmpireMatches from "./pages/Umpire/UmpireMatches";
import PlayerScorecard from "./pages/Player/PlayerScorecard";
import GroundsModule from "./pages/Grounds/GroundsModule";
/* ✅ NEW FILE */
import TournamentDetails from "./pages/Tournament/TournamentDetails";
import HealthAnalyzer from "./pages/HealthAnalyzer/HealthAnalyzer";

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />

        <Route path="/create-tournament" element={<CreateTournament />} />
        <Route path="/my-cricket" element={<MyCricket />} />

        <Route path="/teams" element={<Teams />} />
        <Route path="/start-match" element={<StartMatch />} />
        <Route path="/toss" element={<Toss />} />
        <Route path="/select-players" element={<SelectPlayers />} />
        <Route path="/scoring" element={<Scoring />} />
        <Route path="/result" element={<Result />} />
        {/* ✅ OPEN TOURNAMENT DETAILS */}
        <Route path="/tournament/:id" element={<TournamentDetails />} />
        <Route path="/schedule-match" element={<ScheduleMatch />} />
        <Route path="/scheduled-matches" element={<ScheduledMatches />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/umpire-matches" element={<UmpireMatches />} />
        <Route path="/player-scorecard" element={<PlayerScorecard />} />
        <Route path="/grounds" element={<GroundsModule />} />
        <Route path="/health-analyzer" element={<HealthAnalyzer />} />

      </Routes>
    </Router>
  );
}

export default App;