import { Card } from "antd";
import { useMemo, useState } from "react";
import CustomLoading from "../../common/CustomLoading/CustomLoading";
import { useNavigate, useParams } from "react-router-dom";
import {
  buildAuraGameUrl,
  getAuraLaunchId,
  resolveAuraGame,
} from "./auraCasinoData";
import "./AuraCasino.scss";

/** One Aura table in an iframe, opened with the admin's own token. */
const AuraCasinoView = () => {
  const navigate = useNavigate();
  const [loadedSrc, setLoadedSrc] = useState("");
  const { launchId = "" } = useParams();
  const game = resolveAuraGame(decodeURIComponent(launchId));
  const src = useMemo(
    () =>
      buildAuraGameUrl(localStorage.getItem("token"), getAuraLaunchId(game)),
    [game],
  );

  return (
    <div className="match_slip aura_casino">
      <Card
        className="sport_detail team_name"
        title={game?.name || "Aura Casino"}
        extra={<button onClick={() => navigate(-1)}>Back</button>}
        style={{ margin: 0, width: "100%" }}
        bodyStyle={{ padding: 0 }}>
        {src ? (
          <div style={{ position: "relative" }}>
            {loadedSrc !== src && <CustomLoading />}
            <iframe
              className="aura_casino_iframe"
              src={src}
              title={game?.name || "Aura Casino"}
              allow="autoplay; fullscreen"
              onLoad={() => setLoadedSrc(src)}
            />
          </div>
        ) : (
          <div className="aura_casino_empty">
            Unable to load this Aura Casino table.
          </div>
        )}
      </Card>
    </div>
  );
};

export default AuraCasinoView;
