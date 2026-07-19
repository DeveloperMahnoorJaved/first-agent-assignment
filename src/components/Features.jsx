export default function Features() {
  const features = [
    {
      title: "Natural, coherent conversations",
      description: "Claude excels at understanding context and nuance, providing thoughtful responses that feel genuinely helpful.",
    },
    {
      title: "Strong reasoning abilities",
      description: "Tackle complex problems, analyze data, and think through challenging scenarios with clarity.",
    },
    {
      title: "Creative collaboration",
      description: "From brainstorming ideas to polishing prose, Claude adapts to your creative process.",
    },
    {
      title: "Trustworthy & safe",
      description: "Built with thoughtful safeguards to be helpful, harmless, and honest.",
    },
  ];
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-dark mb-12">
          What makes Claude different
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, idx) => (
            <div key={idx} className="p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-semibold text-dark mb-3 flex items-center gap-2">
                <svg className="h-5 w-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.738 0 3.42 3.42 0 001.946.806 3.42 3.42 0 011.106 4.661 3.42 3.42 0 01-4.738 0 3.42 3.42 0 00-1.106 2.781 3.42 3.42 0 003.42 3.42 3.42 3.42 0 01-3.42 3.42 3.42 3.42 0 01-3.42-3.42 3.42 3.42 0 00-1.106-2.781z"/>
                </svg>
                <span>{feature.title}</span>
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
