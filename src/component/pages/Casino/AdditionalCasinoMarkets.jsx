import "./additionalCasinoMarkets.scss";

const pokerNames = ["Winner", "One Pair", "Two Pair", "Three of a Kind", "Straight", "Flush", "Full House", "Four of a Kind", "Straight Flush"];
const scoreNames = ["Score 1-4", "Score 5-6", "Score 7", "Score 8", "Score 9"];
const active = (runner) => ["ACTIVE", "OPEN", "TRUE", "1"].includes(String(runner?.gstatus ?? "").toUpperCase());
const cardSrc = (card) => {
  const raw = String(card ?? "").trim();
  const value = raw && raw !== "0" ? raw : "1";
  return `https://cdn.926assets.com/g1ver/v111/static/front/img/cards/${value}.jpg`;
};

export default function AdditionalCasinoMarkets({ gameId, runners = [], round = {} }) {
  const byId = new Map((runners || []).map((runner) => [String(runner.sid), runner]));
  const available = (sid) => { const runner = byId.get(String(sid)); return active(runner) && Number(runner?.b1 ?? runner?.rate) > 0; };
  const cards = (ids) => <span className="extra-baccarat-cards">{ids.map((id, index) => String(round?.[`C${id}`] ?? (index < 2 ? "1" : "")).trim()).filter((card, index) => index < 2 || (card && card !== "0")).map((card, index) => <img src={cardSrc(card)} alt="" key={`${index}-${card}`} />)}</span>;
  const odd = (sid, back = true, suffix = "") => {
    const runner = byId.get(String(sid));
    const price = Number(back ? runner?.b1 ?? runner?.rate : runner?.l1);
    const available = active(runner) && Number.isFinite(price) && price > 0;
    return <span className={`extra-odd ${back ? "back" : "lay"} ${available ? "" : "locked"}`} aria-label={`${runner?.nation || runner?.nat || sid} ${back ? "Back" : "Lay"} ${available ? price : "locked"}`}>{available || suffix ? `${available ? price : 0}${suffix}` : <svg className="extra-lock" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 9V6a5 5 0 0 0-10 0v3H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V11a2 2 0 0 0-2-2h-1ZM9 6a3 3 0 0 1 6 0v3H9V6Z" /></svg>}</span>;
  };
  if (gameId === "58") return <div className="extra-casino-board extra-card32">
    {[0, 1].map((column) => <section key={column}><div className="extra-card-heading"><span /><span>Back</span><span>Lay</span></div>
      {[1, 2].map((offset) => { const sid = column * 2 + offset; const runner = byId.get(String(sid)); return <div className="extra-card-row" key={sid}><strong>{runner?.nation || runner?.nat || `Player ${sid + 7}`}</strong>{odd(sid)}{odd(sid, false)}</div>; })}
    </section>)}
  </div>;
  if (gameId === "59") return <div className="extra-casino-board extra-poker20">
    {[1, 2].map((player) => <section key={player}><h3>Player {player === 1 ? "A" : "B"}</h3><div className="extra-poker-grid">
      {pokerNames.map((name, index) => <div className="extra-poker-tile" key={name}><span>{name}</span>{odd(player * 10 + index + 1)}</div>)}
    </div></section>)}
  </div>;
  if (gameId === "70") return <div className="extra-casino-board extra-baccarat2">
    <div className="extra-baccarat-markets"><div className="extra-baccarat-scores">{scoreNames.map((name, index) => <div className={`extra-baccarat-score ${available(index + 6) ? "" : "is-locked"}`} key={name}><span>{name}</span>{odd(index + 6, true, ":1")}</div>)}</div>
      <div className="extra-baccarat-outcomes">{[[4, "Player Pair"], [1, "Player"], [3, "Tie"], [2, "Banker"], [5, "Banker Pair"]].map(([sid, name]) => <div className={`extra-baccarat-outcome outcome-${sid} ${available(Number(sid)) ? "" : "is-locked"}`} key={sid}><span>{name}</span>{odd(Number(sid), true, ":1")}{(sid === 1 || sid === 2) && cards(sid === 1 ? [1, 3, 5] : [2, 4, 6])}</div>)}</div>
    </div>
  </div>;
  return null;
}
