import "./style/App.css";
import "./style/AppResponsive.css"
import React, { useState } from "react";
import TwitterFollowCard from "./components/twitterFollowCard.jsx";
import TwitterNavbar from "./components/twitterNavBar.jsx";
import TwitterFotter from "./components/twitterFotter.jsx";
import TwitterInput from "./components/twitterInput.jsx";
import TwitterPremiumSection from "./components/twitterPremiumSection.jsx";
import TwitterNewsSections from "./components/twitterNewsSections.jsx";
import TwitterGrokButton from "./components/twitterGrokButton.jsx";
import TwitterChatSection from "./components/twitterChatSection.jsx";
import TwitterFeed from "./components/twitterFeeds.jsx";

const users = [
  {
    userName: "midudev",
    name: "Miguel Ángel Durán",
    isFollowing: false,
    verified: true,
  },
  {
    userName: "manz",
    name: "Steve Jobs",
    isFollowing: false,
    verified: true,
  },
  {
    userName: "elonmusk",
    name: "Elon Musk",
    isFollowing: false,
    verified: true,
  },
];

const homeUser = [
  {
    userName: "juanperez",
    name: "Juan Pérez",
  },
];

const App = () => {
  const [isGrokVisible, setIsGrokVisible] = useState(false);
  const [isChatExpanded, setIsChatExpanded] = useState(false);

  const handleToggleGrok = () => {
    setIsGrokVisible((prev) => {
      if (!prev) setIsChatExpanded(false);
      return !prev;
    });
  };

  const handleToggleChat = () => {
    setIsChatExpanded((prev) => {
      if (!prev) setIsGrokVisible(false);
      return !prev;
    });
  };

  return (
    <>
      {/* ESTE ES EL CONTENEDOR PRINCIPAL QUE CREA EL GRID */}
      <div className="twitter-layout">
        {/* --- HIJO 1: COLUMNA IZQUIERDA --- */}
        <nav className="left-nav">
          {homeUser.map(({ userName, name }) => (
            <TwitterNavbar key={userName} homeUser={userName}>
              {name}
            </TwitterNavbar>
          ))}
        </nav>

        {/* --- HIJO 2: COLUMNA CENTRAL --- */}
        <main className="main-feed">
          {homeUser.map(({ userName }) => (
            <TwitterFeed key={userName} homeUser={userName} />
          ))}
          {/* <-- 2. CAMBIO AQUÍ: Usamos el componente Feed que contiene las pestañas y los posts */}
        </main>

        {/* --- HIJO 3: COLUMNA DERECHA --- */}
        <aside className="right-sidebar">
          <div className="right-sidebar-content">
            <section className="tw-searchBar">
              <TwitterInput />
            </section>
            <section className="tw-app-premiumSection">
              <TwitterPremiumSection />
            </section>
            <section className="tw-app-news">
              <h1 className="tw-newsSections-Tittle">
                <strong>Qué está pasando</strong>
              </h1>
              <TwitterNewsSections />
              <div className="tw-newsSection-More">
                <a>Mostrar más</a>
              </div>
            </section>
            <section className="App">
              <h1 className="tw-followCard-Tittle">
                <strong>A quién seguir</strong>
              </h1>
              {users.map(({ userName, name, isFollowing, verified }) => (
                <TwitterFollowCard
                  key={userName}
                  userName={userName}
                  initialIsFollowing={isFollowing}
                  verified={verified}
                >
                  {name}
                </TwitterFollowCard>
              ))}
              <div className="tw-followCard-More">
                <a>Mostrar más</a>
              </div>
            </section>
            <div className="tw-appFotter">
              <TwitterFotter />
            </div>
          </div>
        </aside>
      </div>

      {/* --- ELEMENTOS FLOTANTES (FUERA DEL GRID) --- */}
      <section className="tw-AppgrokSection">
        <TwitterGrokButton
          isGrokVisible={isGrokVisible}
          onToggleGrok={handleToggleGrok}
          isChatExpanded={isChatExpanded}
        />
      </section>
      <section className="tw-AppChatSection">
        <TwitterChatSection
          isExpanded={isChatExpanded}
          onToggleExpansion={handleToggleChat}
        />
      </section>
    </>
  );
};

export default App;
