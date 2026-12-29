// src/components/escape-room/EscapeRoomConcept.jsx

export default function EscapeRoomConcept() {

    const caves = [
        {
            number: "01",
            title: "The Woodland Cave",
            paper: "#dce3ca",
            ink: "#394b30",
            rotation: "md:-rotate-2",
            description: `An underground woodland filled with mushrooms,
                flowers, vines, natural elements, and one big tree. Players begin
                their journey by exploring the environment
                and uncovering interconnected clues.`,
        },
        {
            number: "02",
            title: "The Creature Cavern",
            paper: "#e5d5bb",
            ink: "#654b32",
            rotation: "md:rotate-1",
            description: `A creature-filled cavern with spider webs,
                insects, frogs, and a small pond. The change
                in environment introduces a different
                atmosphere as players continue their journey.`,
        },
        {
            number: "03",
            title: "The Crystal Chamber",
            paper: "#ddd9e9",
            ink: "#59496e",
            rotation: "md:-rotate-1",
            description: `This part of the journey is filled with gem-filled caves and
                crystals and lasers that mark the final stage
                of the adventure.`,
        },
    ];

    return (
        <section id="concept" className="mt-32 scroll-mt-20">

            <div className="cave-mission mx-auto max-w-4xl md:rotate-1">

                <div className="flex flex-wrap items-center justify-between gap-4">

                    <p className="font-major-mono text-sm opacity-70">
                        02 / the concept
                    </p>

                    <span className="cave-mission-stamp font-major-mono text-xs">
                        mission file
                    </span>

                </div>

                <h2 className="mt-4 font-caslon text-5xl md:text-6xl">
                    A Rescue Mission
                </h2>

                <div className="mt-8 space-y-6 font-caslon text-lg leading-relaxed">

                    <p>
                        Lin has gone missing while trying to retrieve an item
                        from Nyrein's basement. Luckily there are some people
                        ready to help him out. However, the search will not be
                        easy as they find out that Nyrein's basement is filled
                        with surprises.
                    </p>

                    <p>
                        In our escape room, the players must venture underground,
                        navigating through three distinct cave environments
                        and solving a series of puzzles to rescue Lin.
                    </p>

                </div>

            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-3">

                {caves.map((cave) => (

                    <article
                        key={cave.number}
                        className={`cave-location-card ${cave.rotation}`}
                        style={{
                            "--cave-paper": cave.paper,
                            "--cave-ink": cave.ink,
                        }}
                    >

                        <p className="font-major-mono text-sm opacity-70">
                            cave {cave.number}
                        </p>

                        <div className="border-t border-dashed border-current opacity-40" />

                        <h3 className="mt-5 font-caslon text-3xl">
                            {cave.title}
                        </h3>

                        <p className="mt-4 font-caslon text-lg leading-relaxed">
                            {cave.description}
                        </p>

                    </article>

                ))}

            </div>

        </section>
    );
}