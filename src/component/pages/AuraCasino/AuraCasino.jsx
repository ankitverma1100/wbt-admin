import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { AURA_CRASH_GAME, AURA_TABS, buildAuraGameUrl, getAuraGamesByTab, getAuraLaunchId, resolveAuraGame } from "./auraCasinoData";
import "./auraCasino.css";

export default function AuraCasino() {
  const { gameId } = useParams();
  const crash = useLocation().pathname.startsWith("/crash-games");
  const [tab, setTab] = useState(AURA_TABS[0]);
  const game = gameId ? resolveAuraGame(gameId) : null;
  const src = game ? buildAuraGameUrl(localStorage.getItem("token"), getAuraLaunchId(game)) : "";
  const games = crash ? [AURA_CRASH_GAME] : tab === AURA_TABS[0] ? [AURA_CRASH_GAME, ...getAuraGamesByTab(tab)] : getAuraGamesByTab(tab);
  return <main className="wbt-aura">
    <div className="wbt-aura__heading"><h1>{game?.name || (crash ? "Crash Games" : "Aura Casino")}</h1><Link to="/aura-casino">Aura Home</Link></div>
    {!gameId && <>
      {!crash && <div className="wbt-aura__tabs" role="tablist" aria-label="Aura game categories">{AURA_TABS.map((item) => <button key={item} type="button" role="tab" aria-selected={tab === item} className={tab === item ? "active" : ""} onClick={() => setTab(item)}>{item}</button>)}</div>}
      <div className="wbt-aura__grid">{games.map((item) => <Link key={`${item.launchId}-${item.name}`} className="wbt-aura__tile" to={`${crash ? "/crash-games" : "/aura-casino"}/${encodeURIComponent(item.launchId)}`}>
        {item.thumb ? <img src={item.thumb} alt={item.name} loading="lazy" /> : <span className="wbt-aura__art" aria-hidden="true">✈</span>}
        <span>{item.name}</span>
      </Link>)}</div>
    </>}
    {gameId && (src ? <iframe title={game?.name || "Aura Casino"} src={src} allow="autoplay; fullscreen" allowFullScreen /> : <p>{game ? "Aura Casino is unavailable. Check the configuration and login." : "Game not found."}</p>)}
  </main>;
}
