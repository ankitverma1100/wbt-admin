/* eslint-disable react/prop-types */
import { useState } from "react";
import { Card, Col, DatePicker, Empty, Row } from "antd";
import { useNavigate } from "react-router-dom";
import { useGetCasinoPnlByDateQuery } from "../../../../store/service/CasinoServices";
import dayjs from "dayjs";
import { auraTables } from "../../AuraCasino/auraCasinoData";
import CustomLoading from "../../../common/CustomLoading/CustomLoading";

const { RangePicker } = DatePicker;

const CasinoProfitAndLoss = ({ aura = false }) => {
  const nav = useNavigate();
  const today = dayjs().format("YYYY-MM-DD");

  const [dates, setDates] = useState({
    fromDate: today,
    toDate: today,
  });

  // Aura has no list endpoint (get-aura-bets-by-date-tableid needs a tableId), so list the local tables.
  const { data, refetch: diamondRefetch, isLoading, isFetching } =
    useGetCasinoPnlByDateQuery(dates, { skip: aura });
  const refetch = aura ? () => {} : diamondRefetch;
  const rows = aura
    ? auraTables.map((game) => ({ key: game.gameId, tableId: game.gameId, eventName: game.name }))
    : data?.data?.[0]?.dataList;

  const handleBackClick = () => {
    nav(-1);
  };

  const handleRangeChange = (value) => {
    if (value) {
      setDates({
        fromDate: value[0].format("YYYY-MM-DD"),
        toDate: value[1].format("YYYY-MM-DD"),
      });
    }
  };

  const handleTodayClick = () => {
    setDates({
      fromDate: today,
      toDate: today,
    });
    refetch();
  };

  return (
    <div className="match_slip casino_diamond">
      <Card
        style={{ margin: 0, width: "100%" }}
        className="sport_detail"
        title={`${aura ? "Aura" : "Diamond"} Casino Details`}
        extra={<button onClick={handleBackClick}>Back</button>}>
        <Row className="profit_apply">
          <Col xs={12} xl={6} lg={6} md={12}>
            <div className="profit_date">
              <RangePicker onChange={handleRangeChange} />
            </div>
          </Col>
          <Col xs={8} xl={4} lg={4} md={8} className="btn_apply">
            <button
              className="ant-btn-danger"
              onClick={() => refetch()}
              style={{ whiteSpace: "wrap" }}>
              Apply
            </button>
            <button
              className="apply_btn1"
              onClick={handleTodayClick}
              style={{ whiteSpace: "wrap" }}>
              Today P/L
            </button>
          </Col>
        </Row>

        <div className="table_section statement_tabs_data">
          {(isLoading || isFetching) && <CustomLoading />}
          <table>
            <thead>
              <tr>
                <th>Game Id</th>
                <th>Type</th>
                {!aura && (
                  <>
                    <th>Exposer</th>
                    <th>P/L</th>
                    <th>Client P/L</th>
                  </>
                )}
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {rows?.map((res) => (
                <tr key={res?.key}>
                  <td>{res?.tableId}</td>
                  <td>{res?.eventName}</td>
                  {!aura && (
                    <>
                      <td>{res?.exposure?.toFixed(2)}</td>
                      <td>{res?.clientpnl?.toFixed(2)}</td>
                      <td>{res?.pnl?.toFixed(2)}</td>
                    </>
                  )}
                  <td>
                    <span
                      onClick={() =>
                        nav(
                          aura
                            ? `/aura-casino/details/${res?.tableId}/${dates.fromDate}/${dates.toDate}`
                            : `/casinoprofitandloss/${res?.marketId}`
                        )
                      }
                      style={{
                        backgroundColor: "rgb(16, 142, 233)",
                        borderRadius: "0px",
                        marginBottom: "8px",
                        color: "#fff",
                        margin: "0 8px 0 0",
                        padding: "4px 7px",
                        fontSize: "12px",
                        cursor: "pointer",
                        whiteSpace: "nowrap",
                      }}>
                      Show View
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {!rows?.length && <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />}
        </div>
      </Card>
    </div>
  );
};

export default CasinoProfitAndLoss;
