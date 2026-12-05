
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Overview from "./pages/Overview";
import Prediction from "./pages/Prediction";
import Analytics from "./pages/Analytics";
import Performance from "./pages/Performance";
import About from "./pages/About";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("overview");

  function renderPage() {
    switch (activePage) {
      case "about":
        return <About />;
      case "performance":
        return <Performance />;
      case "prediction":
        return <Prediction />;

      case "overview":
        return <Overview />;
      case "analytics":
        return <Analytics />;
      default:
        return (
          <section className="dashboard-content">
            <h2>Coming soon</h2>
            <p>This section will be developed in a later phase.</p>
          </section>
        );
    }
  }

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="main-content">
        <Header />
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
