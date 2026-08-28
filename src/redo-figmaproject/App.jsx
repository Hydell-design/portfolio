import Sidebar from "./components/Sidebar.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";

export default function App() {
  return (
    <main className="mx-auto flex min-h-[1024px] max-w-[1440px] bg-bg">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <Header />

        <div
          className="flex flex-1 flex-col items-center justify-center bg-canvas-bg max-[700px]:p-4"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 15%, var(--color-canvas-glow), rgba(242, 208, 177, 0) 60%), radial-gradient(circle at 85% 80%, var(--color-canvas-glow), rgba(242, 208, 177, 0) 60%)",
          }}
        >
          <Hero />
        </div>
      </div>
    </main>
  );
}
