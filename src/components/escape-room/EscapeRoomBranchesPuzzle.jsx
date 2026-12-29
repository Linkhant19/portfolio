// src/components/escape-room/EscapeRoomBranchesPuzzle.jsx

import BranchesPuzzleImage1 from "../../assets/images/escaperoom/branches_puzzle_1.jpg";
import BranchesPuzzleImage2 from "../../assets/images/escaperoom/polaroids.jpg";

export default function EscapeRoomBranchesPuzzle() {

    const iterationSteps = [
        {
            number: "01",
            title: "Initial Design",
            color: "#78664b",
            description: `The original puzzle relied on players
                experimenting with two separate
                branches until they discovered that
                stacking them revealed a number.`,
        },
        {
            number: "02",
            title: "Playtesting",
            color: "#985744",
            description: `During our initial test runs, we
                noticed that players struggled to
                recognize how the branches were
                meant to interact.`,
        },
        {
            number: "03",
            title: "Iteration",
            color: "#536b46",
            description: `To address this, we introduced
                Polaroid-style photographs depicting
                the branches stacked together,
                providing a visual hint without
                directly revealing the combination.`,
        },
    ];

    return (
        <article className="mt-32">

            <div className="branch-field-report ml-auto max-w-4xl md:rotate-1">

                <div className="flex flex-wrap items-center justify-between gap-4">

                    <p className="font-major-mono text-xs opacity-70">
                        featured puzzle 02 / design iteration
                    </p>

                    <span className="branch-report-stamp font-major-mono text-xs">
                        revised design
                    </span>

                </div>

                <h3 className="mt-5 font-caslon text-4xl md:text-5xl">
                    The Hidden Branches
                </h3>

                <div className="mt-6 space-y-6 font-caslon text-lg leading-relaxed">

                    <p>
                        This puzzle challenges players to discover how
                        two separate 3D-printed branches interact.
                        When stacked in the correct arrangement,
                        the branches reveal a hidden four-digit
                        combination.
                    </p>

                    <p>
                        The original puzzle was too challenging for the
                        testers as they did not have the necessary information
                        to arrive to the solution, which was to stack the branches
                        in a specific way to reveal the combination. So, we implemented
                        a creative visual hint to guide the players to the solution.
                    </p>

                </div>

            </div>

            <div className="mt-16">

                <div className="cave-title mb-10 text-[#fff8e7]">

                    <p className="font-major-mono text-sm">
                        photographic evidence
                    </p>

                </div>

                <div className="grid items-center gap-10 md:grid-cols-[1fr_auto_1fr] md:gap-6">

                    <figure className="cave-polaroid text-[#483b2c] md:-rotate-3">

                        <div className="aspect-[4/3] overflow-hidden">

                            <img
                                src={BranchesPuzzleImage1}
                                alt="Two 3D-printed branch pieces used in the Hidden Branches puzzle"
                                loading="lazy"
                                className="h-full w-full object-cover"
                            />

                        </div>

                        <div className="px-2 pb-2 pt-4">

                            <p className="font-major-mono text-xs opacity-60">
                                fig. 01 / original interaction
                            </p>

                            <figcaption className="mt-2 font-caslon text-lg italic">
                                The original branches puzzle being tested by players.
                            </figcaption>

                        </div>

                    </figure>

                    <div
                        aria-hidden="true"
                        className="cave-title mx-auto text-5xl text-[#fff8e7]"
                    >

                        <span className="hidden md:block">→</span>
                        <span className="md:hidden">↓</span>

                    </div>

                    <figure className="cave-polaroid text-[#483b2c] md:rotate-3">

                        <div className="aspect-[4/3] overflow-hidden">

                            <img
                                src={BranchesPuzzleImage2}
                                alt="Hints for the branches puzzle in polaroids"
                                loading="lazy"
                                className="h-full w-full object-cover"
                            />

                        </div>

                        <div className="px-2 pb-2 pt-4">

                            <p className="font-major-mono text-xs opacity-60">
                                fig. 02 / visual intervention
                            </p>

                            <figcaption className="mt-2 font-caslon text-lg italic">
                                The visual hint introduced after playtesting.
                            </figcaption>

                        </div>

                    </figure>

                </div>

            </div>

            <div className="branch-iteration-report mt-20">

                <p className="font-major-mono text-sm opacity-70">
                    from observation to iteration
                </p>

                <h4 className="mt-4 font-caslon text-4xl md:text-5xl">
                    Making the Interaction Discoverable
                </h4>

                <div className="mt-10 grid gap-10 md:grid-cols-3">

                    {iterationSteps.map((step) => (

                        <div
                            key={step.number}
                            className="branch-iteration-step"
                            style={{
                                "--iteration-color": step.color,
                            }}
                        >

                            <p className="branch-iteration-label font-major-mono text-xs">
                                stage {step.number}
                            </p>

                            <h5 className="branch-iteration-label mt-3 font-caslon text-3xl">
                                {step.title}
                            </h5>

                            <p className="mt-4 font-caslon text-lg leading-relaxed">
                                {step.description}
                            </p>

                        </div>

                    ))}

                </div>

            </div>

        </article>
    );
}