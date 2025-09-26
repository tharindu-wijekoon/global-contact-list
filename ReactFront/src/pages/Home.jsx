import React from "react";
import Header from "../components/Header.jsx";
import MainSection from "../components/MainSection";
import Sidebar from "../components/Sidebar.jsx";

const Home = () => {
  return (
    <div className="bg-[#F9FAFB] min-h-screen flex  flex-col w-full">
      <Header />
      <main className="flex container  ">
        <Sidebar />
        <MainSection />
      </main>
    </div>
  );
};

export default Home;
