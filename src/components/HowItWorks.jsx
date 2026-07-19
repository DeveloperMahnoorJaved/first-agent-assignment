export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Ask anything",
      description: "Ask Claude any question, from simple queries to complex multi-step reasoning tasks.",
    },
    {
      number: "02",
      title: "Get thoughtful responses",
      description: "Claude processes your input with careful attention to nuance and context.",
    },
    {
      number: "03",
      title: "Continue the conversation",
      description: "Build upon previous exchanges for deeper, more productive dialogues.",
    },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-dark mb-12">
          How it works
        </h2>
        <div className="grid gap-12 sm:grid-cols-1 lg:grid-cols-3 items-start">
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-start gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center bg-primary/10 text-primary rounded-lg">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-dark">{step.title}</h3>
              </div>
              <p className="text-gray-600 text-center max-w-xl">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
