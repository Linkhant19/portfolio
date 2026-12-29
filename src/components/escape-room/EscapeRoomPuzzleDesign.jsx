// src/components/escape-room/EscapeRoomPuzzleDesign.jsx
// the puzzle design portion

// my images
import PuzzleDraftOneImage from "../../assets/images/escaperoom/puzzle_draft_1.jpg";
import PuzzleDraftTwoImage from "../../assets/images/escaperoom/puzzle_draft_2.jpg";
import PuzzleDraftThreeImage from "../../assets/images/escaperoom/puzzle_draft_3.jpg";
import PuzzleDraftFourImage from "../../assets/images/escaperoom/puzzle_draft_4.jpg";
import RoomPathImage from "../../assets/images/escaperoom/room_path.png";

export default function EscapeRoomPuzzleDesign() {

    const puzzleDrafts = [
        PuzzleDraftOneImage,
        PuzzleDraftTwoImage,
        PuzzleDraftThreeImage,
        PuzzleDraftFourImage,
    ];

    const rotations = [
        "md:-rotate-3",
        "md:rotate-2",
        "md:-rotate-2",
        "md:rotate-3",
    ];

    return (
        <section id="puzzle-design" className="mt-32 scroll-mt-20">

            <div className="cave-design-notes max-w-4xl md:-rotate-1">

                <p className="font-major-mono text-sm opacity-70">
                    03 / puzzle design
                </p>

                <h2 className="mt-4 font-caslon text-5xl md:text-6xl">
                    Designing the Adventure
                </h2>

                <div className="mt-8 space-y-6 font-caslon text-lg leading-relaxed">

                    <p>
                        One of my main contributions to the project
                        was puzzle ideation and design, particularly
                        for the first and third rooms.
                    </p>

                    <p>
                        I explored puzzle videos, games, and other
                        interactive experiences for inspiration,
                        sketching early concepts on my iPad before
                        sharing and discussing them with Nyrein.
                    </p>

                    <p>
                        As the ideas developed, we considered how
                        each puzzle would fit into its environment
                        and connect with the rest of the adventure.
                    </p>

                </div>

            </div>

            <div className="mt-16">

                <div className="cave-title mb-10 text-[#fff8e7]">
                    <p className="font-major-mono text-sm">
                        early puzzle sketches
                    </p>
                </div>

                <div className="grid grid-cols-2 items-start gap-x-5 gap-y-10 lg:grid-cols-4">

                    {puzzleDrafts.map((draft, index) => (

                        <figure
                            key={draft}
                            className={`
                                cave-draft-sheet
                                ${rotations[index]}
                                ${index % 2 === 1 ? "md:mt-6" : ""}
                            `}
                        >

                            <img
                                src={draft}
                                alt={`Early escape room puzzle sketch ${index + 1}`}
                                loading="lazy"
                                className="w-full object-contain"
                            />

                            <figcaption className="mt-4 text-center font-major-mono text-xs opacity-70">
                                draft 0{index + 1}
                            </figcaption>

                        </figure>

                    ))}

                </div>

                <div className="cave-paper ml-auto mt-10 max-w-md rotate-1">

                    <p className="font-caslon text-base italic">
                        Early puzzle concepts sketched on my iPad
                        during the ideation process.
                    </p>

                </div>

            </div>

            <div className="cave-blueprint mt-24 md:rotate-[0.5deg]">

                <div className="flex flex-wrap items-center justify-between gap-4">

                    <p className="font-major-mono text-sm opacity-80">
                        puzzle architecture
                    </p>

                    <p className="font-major-mono text-xs opacity-60">
                        03 environments / 09 puzzles
                    </p>

                </div>

                <h3 className="mt-4 font-caslon text-4xl md:text-5xl">
                    Pathing Drafts
                </h3>

                <p className="mt-6 max-w-3xl font-caslon text-lg leading-relaxed">
                    The escape room features 9 puzzles across
                    three environments. While the second and third
                    rooms follow a mostly linear progression, the
                    first room uses interconnected puzzles to let
                    players approach the challenge in different ways
                    and engage all individuals.
                </p>

                <div className="mt-10 border border-[#b6d0dc]/50 bg-white/95 p-3 md:p-6">

                    <img
                        src={RoomPathImage}
                        alt="Escape room puzzle progression and room pathing diagram"
                        loading="lazy"
                        className="h-auto w-full object-contain"
                    />

                </div>

                <div className="mt-6 flex flex-wrap justify-between gap-3 border-t border-[#b6d0dc]/50 pt-4">

                    <p className="font-major-mono text-xs opacity-70">
                        the caves: a world below
                    </p>

                    <p className="font-major-mono text-xs opacity-70">
                        fig. 01 — puzzle progression
                    </p>

                </div>

            </div>

        </section>
    );
}