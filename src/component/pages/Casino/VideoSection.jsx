import { useParams } from "react-router-dom";
import CardOnVideo from "./CardOnVideo";
import Card2OnVideo from "./Card2OnVideo";
import SingleCardOnVideo from "./SingleCardOnVideo";
import AndarBaharCardOnVideo from "./AndarBaharCardOnVideo";
import OneDayCard from "./OneDayCard";
import CardComp from "./CardComp";
import PropTypes from "prop-types";
import LiveCasinoCards from "./LiveCasinoCards";
import FlipClock from "./FlipClock";

const VideoSection = ({ t1, t3, t2, time }) => {
  const { id } = useParams();
  if (["58", "59", "70"].includes(String(id))) {
    return <div className="casino-reference-stage">
      <div className="admin-casino-video-missing">Live video is unavailable for this game.</div>
      <div className="casino-reference-cards"><LiveCasinoCards gameId={id} round={t1 || {}} /></div>
      <FlipClock value={t1?.autotime ?? time} />
    </div>;
  }

  const videoData = {
    52: "3035",
    55: "3041",
    53: "3058",
    54: "3056",
    51: "3030",
    61: "3047",
    60: "3053",
    58: "3051",
    59: "3052",
  };
  const showCards = (label, values) => {
    const visible = values.filter((value) => value && value !== "0" && value !== "1");
    if (!visible.length) return null;
    return <div className="admin-casino-card-group" key={label}>
      <strong>{label}</strong>
      <div>{visible.map((card, index) => <CardComp key={index} shown={true} card={String(card)} />)}</div>
    </div>;
  };
  const card32Cards = String(t1?.desc || "").split(",");
  const cardOnVideoById = {
    51: <CardOnVideo t1={t1} />,
    52: <Card2OnVideo t1={t1} />,
    54: <SingleCardOnVideo t1={t1} />,
    60: <AndarBaharCardOnVideo t3={t3} />,
    // 61: <Card2OnVideo t1={t1} />,
    55: <SingleCardOnVideo t1={t1} />,
    53: <SingleCardOnVideo t1={t1} />,
    57: <CardOnVideo t1={t1} />,
    61: <OneDayCard t2={t2} />,
    62: <Card2OnVideo t2={t2} />,
  };
  return (
    <div className="gx-news-tags-row">
      <div className="casino_cards_section">
        {t1 && cardOnVideoById[id]}
        {id === "58" && [8, 9, 10, 11].map((player, index) => showCards(
          `Player ${player}: ${t1?.[`C${index + 1}`] || 0}`,
          card32Cards.filter((_, cardIndex) => cardIndex % 4 === index)
        ))}
        {id === "59" && <>
          {showCards("Player A", [t1?.C1, t1?.C2])}
          {showCards("Player B", [t1?.C3, t1?.C4])}
          {showCards("Board", [t1?.C5, t1?.C6, t1?.C7, t1?.C8, t1?.C9])}
        </>}
        {id === "70" && <>
          {showCards("Player", [t1?.C1, t1?.C3, t1?.C5])}
          {showCards("Banker", [t1?.C2, t1?.C4, t1?.C6])}
        </>}
      </div>
      {videoData[id] ? <iframe
        title="Casino Video"
        className="gx-reletive gx-w-100 casino_video"
        src={`https://casino.loki7exch.com/route/?id=${videoData[id]}`}
      /> : <div className="admin-casino-video-missing">Live video is unavailable for this game.</div>}
    </div>
  );
};

VideoSection.propTypes = {
  t1: PropTypes.any,
  t3: PropTypes.any,
};

export default VideoSection;
