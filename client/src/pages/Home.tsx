import {CTABanner,DashboardPreview, FAQ, Features, Footer,Hero, HowItWorks, Learners,Navbar,Reviews} from "../components/Home/Index.tsx"

export default function DocMindLandingPage() {
  return (
    <main className="min-h-screen bg-white font-sans">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Features />
      <DashboardPreview />
      <Learners />
      <Reviews />
      <CTABanner />
      <Footer />
    </main>
  );
}
