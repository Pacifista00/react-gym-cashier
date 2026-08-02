import { BrowserRouter as Router, Routes, Route } from "react-router";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import NotFound from "./pages/OtherPage/NotFound";
import UserProfiles from "./pages/UserProfiles";
import Videos from "./pages/UiElements/Videos";
import Images from "./pages/UiElements/Images";
import Alerts from "./pages/UiElements/Alerts";
import Badges from "./pages/UiElements/Badges";
import Avatars from "./pages/UiElements/Avatars";
import Buttons from "./pages/UiElements/Buttons";
import LineChart from "./pages/Charts/LineChart";
import BarChart from "./pages/Charts/BarChart";
import Calendar from "./pages/Calendar";
import BasicTables from "./pages/Tables/BasicTables";
import FormElements from "./pages/Forms/FormElements";
import Blank from "./pages/Blank";
import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";
import Home from "./pages/Dashboard/Home";
import Dashboard from "./pages/Dashboard/Dashboard";
import ScanMemberPage from "./pages/Dashboard/ScanMember";
import CashierPage from "./pages/Dashboard/Cashier";
import VisitorPage from "./pages/Dashboard/Visitor";
import MemberPage from "./pages/Dashboard/Member";
import MembershipPage from "./pages/Dashboard/Membership";
import PackagePage from "./pages/Dashboard/Package";
import MemberCardPage from "./pages/Dashboard/MemberCard";
import ProductStockPage from "./pages/Dashboard/ProductStock";
import PrintBarcodePage from "./pages/Dashboard/PrintBarcode";
import SellingHistoryPage from "./pages/Dashboard/SellingHistory";
import TransactionHistoryPage from "./pages/Dashboard/TransactionHistory";

export default function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Dashboard Layout */}
          <Route element={<AppLayout />}>
            <Route index path="/" element={<Dashboard />} />
            <Route index path="/scan" element={<ScanMemberPage />} />
            <Route index path="/cashier" element={<CashierPage />} />
            <Route index path="/visitor" element={<VisitorPage />} />
            <Route index path="/member" element={<MemberPage />} />
            <Route index path="/membership" element={<MembershipPage />} />
            <Route index path="/package" element={<PackagePage />} />
            <Route index path="/member-card" element={<MemberCardPage />} />
            <Route index path="/product-stock" element={<ProductStockPage />} />
            <Route index path="/print-barcode" element={<PrintBarcodePage />} />
            <Route index path="/selling-history" element={<SellingHistoryPage />} />
            <Route index path="/transaction-history" element={<TransactionHistoryPage />} />
            {/* <Route index path="/" element={<Home />} /> */}

            {/* Others Page */}
            <Route path="/profile" element={<UserProfiles />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/blank" element={<Blank />} />

            {/* Forms */}
            <Route path="/form-elements" element={<FormElements />} />

            {/* Tables */}
            <Route path="/basic-tables" element={<BasicTables />} />

            {/* Ui Elements */}
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/avatars" element={<Avatars />} />
            <Route path="/badge" element={<Badges />} />
            <Route path="/buttons" element={<Buttons />} />
            <Route path="/images" element={<Images />} />
            <Route path="/videos" element={<Videos />} />

            {/* Charts */}
            <Route path="/line-chart" element={<LineChart />} />
            <Route path="/bar-chart" element={<BarChart />} />
          </Route>

          {/* Auth Layout */}
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />

          {/* Fallback Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </>
  );
}
