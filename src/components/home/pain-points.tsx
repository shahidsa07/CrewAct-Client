
import { X } from 'lucide-react';

const points = [
    {
        title: "I don't know what to build",
        description: "Learning theory is easy, building real software is hard without a roadmap."
    },
    {
        title: "I've never worked with a dev team",
        description: "Working alone won't teach you code reviews, Git, or agile workflows."
    },
    {
        title: "My certifications are irrelevant",
        description: "Your resume says 'React developer'. But can you defend your project in an interview?"
    },
    {
        title: "My GitHub is empty or fake",
        description: "Companies can see when your projects are just tutorial clones."
    },
    {
        title: "I'm scared of interviews",
        description: "Tutorials don't prepare you for real-world questions."
    }
];

export function PainPoints() {
    return (
        <section className="py-20 md:py-32">
            <div className="container">
                <div className="mx-auto max-w-4xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
                        The Problem
                    </h2>
                     <p className="mt-4 text-lg leading-8 text-muted-foreground">
                        Traditional learning methods fall short in today's fast-paced world.
                    </p>
                </div>
                <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                    {points.slice(0, 3).map((point) => (
                        <div key={point.title} className="flex gap-4">
                            <X className="h-6 w-6 text-destructive flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="text-lg font-semibold text-foreground">{point.title}</h3>
                                <p className="mt-2 text-muted-foreground">{point.description}</p>
                            </div>
                        </div>
                    ))}
                    {points.slice(3).map((point) => (
                        <div key={point.title} className="flex gap-4 sm:col-start-auto lg:col-start-auto">
                             <X className="h-6 w-6 text-destructive flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="text-lg font-semibold text-foreground">{point.title}</h3>
                                <p className="mt-2 text-muted-foreground">{point.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
                 <div className="mt-16 text-center">
                    <p className="text-lg text-muted-foreground">
                        You're not alone. Thousands feel the same – until they build with us.
                    </p>
                </div>
            </div>
        </section>
    )
}
