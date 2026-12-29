// src/components/escape-room/EscapeRoomBuilding.jsx

import EscapeRoomProgress from "./EscapeRoomProgress";

export default function EscapeRoomBuilding() {
    return (
        <section id="building" className="mt-32 scroll-mt-20">

            <div className="cave-construction-log max-w-5xl md:-rotate-1">

                <div className="flex flex-wrap items-center justify-between gap-4">

                    <p className="font-major-mono text-xs opacity-70">
                        05 / bringing the world to life
                    </p>

                    <span className="cave-construction-stamp font-major-mono text-xs">
                        build log
                    </span>

                </div>

                <h2 className="mt-5 font-caslon text-5xl md:text-6xl">
                    How We Transformed the Basement
                </h2>

                <p className="mt-8 max-w-3xl font-caslon text-lg leading-relaxed">
                    Designing the puzzles was not the only part of
                    our project. We also needed to transform
                    an ordinary basement into a cave-like
                    environment where we could integrate our puzzles.
                </p>

            </div>

            <div className="mt-16">
                <EscapeRoomProgress />
            </div>

            <div className="mt-20 grid gap-12 md:grid-cols-2">

                <article
                    className="cave-work-order md:-rotate-1"
                    style={{
                        "--work-paper": "#e5d6ba",
                    }}
                >

                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#93866a]/60 pb-4">

                        <p className="font-major-mono text-xs opacity-70">
                            work order 01
                        </p>

                        <p className="font-major-mono text-xs">
                            nyrein
                        </p>

                    </div>

                    <p className="mt-6 font-major-mono text-xs opacity-70">
                        construction & technology
                    </p>

                    <h3 className="mt-4 font-caslon text-4xl">
                        Building the Physical Experience
                    </h3>

                    <p className="mt-6 font-caslon text-lg leading-relaxed">
                        Nyrein led much of the physical
                        construction, building the walls that
                        separated our three caves
                        and implementing interactive mechanisms,
                        including laser-based installations
                        connected to lights.
                    </p>

                </article>

                <article
                    className="cave-work-order md:rotate-1"
                    style={{
                        "--work-paper": "#dce1c9",
                    }}
                >

                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#93866a]/60 pb-4">

                        <p className="font-major-mono text-xs opacity-70">
                            work order 02
                        </p>

                        <p className="font-major-mono text-xs">
                            lin
                        </p>

                    </div>

                    <p className="mt-6 font-major-mono text-xs opacity-70">
                        environmental and puzzle design
                    </p>

                    <h3 className="mt-4 font-caslon text-4xl">
                        Creating the Atmosphere
                    </h3>

                    <p className="mt-6 font-caslon text-lg leading-relaxed">
                        Once the room structures were in place,
                        I worked on decorating the environments
                        to establish the atmosphere of each cave.

                        From woodland elements to swampy creatures
                        and crystals, I utilized affordable materials
                        and cohesive color palettes to create
                        visually engaging environments that our players could explore.
                    </p>

                </article>

            </div>

        </section>
    );
}