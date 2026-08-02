import {DashboardPreview, Features, Footer,Hero, HowItWorks, Navbar,Reviews} from "../components/Home/Index.tsx"

export default function DocMindLandingPage() {
  return (
    <main className="min-h-screen bg-white font-sans">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <DashboardPreview />
      <Reviews />
      <Footer />
    </main>
  );
}
