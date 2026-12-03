
import Sidebar from "@/components/sidebar";
import Header from "@/components/header";
import SummaryCards from "@/components/summarycard";
import StockTable from "@/components/stocktable";
import ClosingActivity from "@/components/closingactivity";

export default function Home() {
  return (
    <div className="dashboard-layout">
      <Sidebar role="Staff" />

      <main className="main-content">
        <Header role="Staff" />

        <SummaryCards />

        <div className="dashboard-grid">
          <StockTable />
          <ClosingActivity />
        </div>
      </main>
    </div>
  );
}
