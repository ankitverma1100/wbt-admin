import { Card, Tabs } from "antd";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaPlane } from "react-icons/fa";
import {
  AURA_CRASH_GAME,
  AURA_TABS,
  getAuraGamesByTab,
} from "./auraCasinoData";
import "./AuraCasino.scss";

const FALLBACK_THUMB = "/Images/casino.png";

/**
 * Aura Casino lobby for the admin panel (same tables as the client site).
 * Clicking a table opens it in /aura-casino/play/:launchId.
 */
const AuraCasinoList = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState(AURA_TABS[0]);

  const games =
    tab === AURA_TABS[0]
      ? [AURA_CRASH_GAME, ...getAuraGamesByTab(tab)]
      : getAuraGamesByTab(tab);

  return (
    <div className="match_slip aura_casino">
      <Card
        className="sport_detail team_name"
        title="Aura Casino"
        extra={<button onClick={() => navigate(-1)}>Back</button>}
        style={{ margin: 0, width: "100%" }}>
        <Tabs
          className="aura_casino_tabs"
          activeKey={tab}
          onChange={setTab}
          items={AURA_TABS.map((item) => ({ key: item, label: item }))}
        />
        <div className="aura_casino_grid">
          {games.map((game) => (
            <button
              type="button"
              key={`${game.launchId}-${game.name}`}
              className="aura_casino_tile"
              onClick={() =>
                navigate(`/aura-casino/play/${encodeURIComponent(game.launchId)}`)
              }>
              {game.thumb ? (
                <img
                  src={game.thumb}
                  alt={game.name}
                  loading="lazy"
                  onError={(event) => {
                    const img = event.currentTarget;
                    if (!img.src.endsWith(FALLBACK_THUMB))
                      img.src = FALLBACK_THUMB;
                  }}
                />
              ) : (
                // No artwork (Aviator): plane badge like the client site
                <div className="aura_casino_art">
                  <FaPlane />
                </div>
              )}
              <span>{game.name}</span>
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default AuraCasinoList;
