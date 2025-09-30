
const steps = [
  {
    step: 1,
    title: "Join a Cohort",
    description: "Sign up and get matched with a small, dedicated team of learners who share your goals.",
    align: "left",
  },
  {
    step: 2,
    title: "Collaborate on Projects",
    description: "Dive into hands-on projects, working with your crew to build real applications from scratch.",
    align: "right",
  },
  {
    step: 3,
    title: "Validate Your Skills",
    description: "Receive feedback, complete milestones, and earn an interview-backed certificate.",
    align: "left",
  },
  {
    step: 4,
    title: "Connect with Partners",
    description: "Get introduced to our network of hiring partners looking for talent just like you.",
    align: "right",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-background">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            How It Works
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            A simple, effective path to mastering new skills.
          </p>
        </div>

        <div className="relative mt-16 md:mt-24">
          <div className="hidden md:block absolute left-1/2 top-0 h-full w-px bg-border -translate-x-1/2"></div>
          
          <div className="space-y-12 md:space-y-0">

            <div className="md:grid md:grid-cols-2 md:gap-x-12 md:gap-y-16 space-y-12 md:space-y-0">
              {steps.map((step, index) => (
                <div key={step.title} className={`relative flex gap-6 ${step.align === 'right' ? 'md:flex-row-reverse md:text-right' : ''}`}>
                   <div className={`md:hidden absolute top-0 h-full w-px bg-border ${step.align === 'left' ? 'left-6' : 'right-6'}`}></div>
                   <div className="md:hidden absolute top-1/2 h-px w-4 bg-border -translate-y-1/2"></div>

                  <div className={`z-10 flex-shrink-0 h-12 w-12 rounded-full bg-primary flex items-center justify-center font-bold text-primary-foreground ${step.align === 'right' ? 'md:ml-auto' : ''}`}>
                    {step.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{step.title}</h3>
                    <p className="mt-2 text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
