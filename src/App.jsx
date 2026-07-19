import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import CTA from './components/CTA';
import Footer from './components/Footer';

function About() {
  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-dark mb-6">About Claude</h1>
        <p className="text-gray-600 leading-relaxed mb-6">
          Claude is a next-generation AI assistant created by Anthropic, designed to be helpful, honest, and harmless. Built with constitutional AI principles, Claude aims to provide safe and reliable interactions across a wide range of topics and tasks.
        </p>
        <p className="text-gray-600 leading-relaxed">
          Whether you need help with analysis, writing, coding, or just want to have a thoughtful conversation, Claude is here to assist.
        </p>
      </div>
    </section>
  );
}

function Blog() {
  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-dark mb-6">Blog</h1>
        <p className="text-gray-600">Latest updates, insights, and stories from the Claude team.</p>
        {/* Blog posts would go here */}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={(
              <>
                <Hero />
                <Features />
                <HowItWorks />
                <CTA />
              </>
            )} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
