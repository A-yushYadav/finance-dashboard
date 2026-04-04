import { useState } from "react";
import InsightsHeader from "../components/InsightsHeader";
import InsightsCharts from "../components/InsightsCharts";
import InsightsMiddleRow from "../components/InsightsMiddleRow";
import InsightsPlatformTable from "../components/InsightsPlatformTable";

const Insights = () => {
  const [activePeriod, setActivePeriod] = useState("Monthly");

  return (
    <div className="flex flex-col gap-4">
      <InsightsHeader
        activePeriod={activePeriod}
        setActivePeriod={setActivePeriod}
      />
      <InsightsCharts activePeriod={activePeriod} />
      <InsightsMiddleRow />
      <InsightsPlatformTable />
    </div>
  );
};

export default Insights;
