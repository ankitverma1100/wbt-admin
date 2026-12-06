import "./liveCasinoCards.css";

const CARD_ROOT = "https://cdn.926assets.com/g1ver/v111/static/front/img/cards";
const BACK = CARD_ROOT + "/1.jpg";
const rawCard = (value) => String(value ?? "").trim();
const hasFace = (value) => { const card = rawCard(value); return card !== "" && card !== "0" && card !== "1"; };

function LiveCard({ value, index }) {
  const card = rawCard(value);
  const face = hasFace(card);
  return <img
    key={index + "-" + card}
    className={"casino-live-cards__card" + (face ? " is-face" : "")}
    src={face ? CARD_ROOT + "/" + card + ".jpg" : BACK}
    alt={face ? "Playing card" : "Face-down card"}
    onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = BACK; }}
  />;
}

export default function LiveCasinoCards({ gameId, round = {} }) {
  const field = (number) => rawCard(round?.["C" + number]);
  if (String(gameId) === "58" || gameId === "OD32card") {
    const dealt = String(round?.desc || "").split(",").map(rawCard);
    const groups = [8, 9, 10, 11].map((player, index) => ({
      player,
      score: Number(round?.["C" + (index + 1)] || 0),
      cards: dealt.filter((card, cardIndex) => cardIndex % 4 === index && hasFace(card)),
    })).filter((group) => group.cards.length > 0);
    const highScore = Math.max(...groups.map((group) => group.score), 0);
    return <div className="casino-live-cards casino-live-cards--card32">
      {groups.map((group) => <section key={group.player}>
        <div className={"casino-live-cards__label" + (group.score > 0 && group.score === highScore ? " is-leading" : "")}>
          Player {group.player}: <span className="casino-live-cards__score">{group.score}</span>
        </div>
        <div className="casino-live-cards__row">{group.cards.map((value, index) => <LiveCard key={index + "-" + value} value={value} index={index} />)}</div>
      </section>)}
    </div>;
  }
  if (String(gameId) === "59" || gameId === "ODpoker20") {
    const group = (label, ids) => <section key={label}>
      <div className="casino-live-cards__label">{label}</div>
      <div className="casino-live-cards__row">{ids.map((id) => <LiveCard key={id + "-" + field(id)} value={field(id)} index={id} />)}</div>
    </section>;
    return <div className="casino-live-cards casino-live-cards--poker20">
      <div className="casino-live-cards__players">{group("Player A", [1, 2])}{group("Player B", [3, 4])}</div>
      {group("Board", [5, 6, 7, 8, 9])}
    </div>;
  }
  if (String(gameId) === "70" || gameId === "ODbaccarat2") {
    const group = (label, ids) => <section key={label}>
      <div className="casino-live-cards__label">{label}</div>
      <div className="casino-live-cards__row">{ids.map((id) => <LiveCard key={id + "-" + field(id)} value={field(id)} index={id} />)}</div>
    </section>;
    return <div className="casino-live-cards casino-live-cards--baccarat2">
      {group("Player", [1, 3, 5])}{group("Banker", [2, 4, 6])}
    </div>;
  }
  return null;
}
