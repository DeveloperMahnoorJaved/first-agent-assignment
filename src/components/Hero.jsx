export default function Hero() {
  return (
    <section className="relative bg-background py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl font-bold text-dark mb-6">
          Meet Claude
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Your AI partner for thoughtful, nuanced, and cooperative conversations.
        </p>
        <div className="flex flex-col sm:flex-row sm:justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <button className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-medium">
            Try Claude for free
          </button>
          <button className="px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary/50 transition">
            Learn how it works
          </button>
        </div>
      </div>
      {/* Illustration placeholder */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent"></div>
        <svg className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-64" viewBox="0 0 256 128" aria-hidden="true">
          <path fill="currentColor" fillOpacity="0.1" d="M0 32c64 0 128 16 128 32V128H0V32z"/>
        </svg>
      </div>
    </section>
  );
}
