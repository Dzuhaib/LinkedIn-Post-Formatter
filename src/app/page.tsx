import LinkedInFormatter from "@/components/LinkedInFormatter";

export default function Home() {
  return (
    <main className="main-layout">
      <header className="header">
        <div className="header-content">
          <h1>LinkedIn Formatter</h1>
          <p>Format your LinkedIn posts with Bold, Italics, Lists, and Symbols. 100% Unicode compatible.</p>
        </div>
      </header>
      
      <section className="app-section">
        <LinkedInFormatter />
      </section>

      <footer className="footer">
        <p>No data is saved. Formatting is applied instantly in your browser.</p>
      </footer>
    </main>
  );
}
