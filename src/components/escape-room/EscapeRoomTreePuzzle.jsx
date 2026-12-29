// src/components/escape-room/EscapeRoomTreePuzzle.jsx

import TreePuzzleImage1 from "../../assets/images/escaperoom/tree_puzzle_1.jpg";
import MainTreeVideo from "../../assets/images/escaperoom/main_tree_video.mp4";
import BranchImage1 from "../../assets/images/escaperoom/tree_1.png";
import BranchImage2 from "../../assets/images/escaperoom/tree_2.png";
import BranchImage3 from "../../assets/images/escaperoom/tree_3.png";
import BranchImage4 from "../../assets/images/escaperoom/tree_4.png";
import AutoPlayVideo from "../ui/AutoPlayVideo";

export default function EscapeRoomTreePuzzle() {

    const clues = [
        {
            stage: "01",
            title: "No Branches",
            description: "Count the leaves.",
            image: BranchImage1,
            rotation: "md:-rotate-2",
        },
        {
            stage: "02",
            title: "One Branch",
            description: "Discover multiplication.",
            image: BranchImage2,
            rotation: "md:rotate-1",
        },
        {
            stage: "03",
            title: "Two Branches",
            description: "Introduce subtraction.",
            image: BranchImage3,
            rotation: "md:-rotate-1",
        },
        {
            stage: "04",
            title: "Three Branches",
            description: "Apply division.",
            image: BranchImage4,
            rotation: "md:rotate-2",
        },
    ];

    return (
        <article className="mt-24">

            <div className="tree-research-paper ml-auto max-w-4xl md:rotate-1">

                <div className="flex flex-wrap items-center justify-between gap-4">

                    <p className="font-major-mono text-xs opacity-70">
                        featured puzzle 01 / puzzle design
                    </p>

                    <span className="tree-research-label font-major-mono text-xs">
                        woodland study
                    </span>

                </div>

                <h3 className="mt-5 font-caslon text-4xl md:text-5xl">
                    The Tree of Operations
                </h3>

                <p className="mt-6 font-caslon text-lg leading-relaxed">
                    For the Woodland Cave's final challenge, I wanted
                    players to do more than find another combination.
                    I wanted them to learn a new system, gradually
                    build their understanding, and eventually realize
                    that the final puzzle had been part of their
                    surroundings all along.
                </p>

            </div>

            <figure className="cave-polaroid mx-auto mt-12 max-w-5xl md:-rotate-1">

                <div className="aspect-video overflow-hidden">

                    <img
                        src={TreePuzzleImage1}
                        alt="Testers solving the tree puzzle"
                        loading="lazy"
                        className="h-full w-full object-cover"
                    />

                </div>

                <figcaption className="py-3 text-center font-caslon text-lg italic">
                    The Tree of Operations in the Woodland Cave
                </figcaption>

            </figure>

            <div className="tree-research-paper mt-20 max-w-4xl md:-rotate-1">

                <p className="font-major-mono text-sm opacity-70">
                    the design
                </p>

                <h4 className="mt-4 font-caslon text-4xl md:text-5xl">
                    Learning the Language of Trees
                </h4>

                <div className="mt-8 space-y-6 font-caslon text-lg leading-relaxed">

                    <p>
                        At the beginning of the room, players receive
                        an illustration of a tree without branches.
                        As they solve other puzzles, they collect
                        additional illustrations, each introducing
                        another branch and a new mathematical rule.
                    </p>

                    <p>
                        The first illustration establishes that the
                        number represented by a tree is determined
                        by its leaves. Subsequent illustrations
                        introduce multiplication, subtraction,
                        and division through additional branches.
                    </p>

                    <p>
                        Rather than presenting the complete system
                        at once, I designed the clues to reveal
                        its rules progressively as players move
                        through the room and solve puzzles.
                    </p>

                </div>

            </div>

            <div className="mt-16">

                <div className="cave-title mb-8 text-[#fff8e7]">

                    <p className="font-major-mono text-sm">
                        the clues / progressive discovery
                    </p>

                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    {clues.map((step) => (

                        <figure
                            key={step.stage}
                            className={`tree-clue-sheet ${step.rotation}`}
                        >

                            <div className="flex items-center justify-between border-b border-[#87916d]/50 pb-3">

                                <p className="font-major-mono text-xs">
                                    specimen {step.stage}
                                </p>

                                <span className="font-caslon text-xl opacity-60">
                                    {["#", "×", "−", "÷"][Number(step.stage) - 1]}
                                </span>

                            </div>

                            <div className="my-6 flex aspect-square items-center justify-center">

                                <img
                                    src={step.image}
                                    alt={`Tree clue: ${step.title}`}
                                    loading="lazy"
                                    className="h-full w-full object-contain"
                                />

                            </div>

                            <figcaption className="border-t border-dashed border-[#87916d]/60 pt-4">

                                <h5 className="font-caslon text-2xl">
                                    {step.title}
                                </h5>

                                <p className="mt-2 font-caslon text-lg italic">
                                    {step.description}
                                </p>

                            </figcaption>

                        </figure>

                    ))}

                </div>

            </div>

            <div className="tree-discovery-paper mt-24">

                <p className="font-major-mono text-sm opacity-70">
                    the final reveal
                </p>

                <h4 className="mt-4 font-caslon text-5xl md:text-6xl">
                    The Answer All Along
                </h4>

                <div className="mt-10 border border-[#87916d] bg-[#f1eddf] p-2 md:p-4">

                    <div className="aspect-video overflow-hidden">

                        <AutoPlayVideo src={MainTreeVideo} />

                    </div>

                    <p className="mt-3 text-center font-caslon text-base italic">
                        From illustrated clues to physical space
                    </p>

                </div>

                <div className="mt-10 grid gap-10 md:grid-cols-2">

                    <div>

                        <p className="border-b border-[#87916d]/60 pb-3 font-major-mono text-xs">
                            from paper to physical space
                        </p>

                        <p className="mt-4 font-caslon text-lg leading-relaxed">
                            After collecting and interpreting the illustrated
                            clues, players must recognize that the final
                            tree is not on another sheet of paper.

                            Instead, it is the physical tree that
                            I am tied to. The physical tree will have the same leaves
                            and branches as the illustrations, and will require the players
                            to apply the rules they have learned.
                        </p>

                    </div>

                    <div className="md:border-l md:border-[#87916d]/50 md:pl-8">

                        <p className="border-b border-[#87916d]/60 pb-3 font-major-mono text-xs">
                            connecting the puzzle to the story
                        </p>

                        <p className="mt-4 font-caslon text-lg leading-relaxed">
                            Throughout the experience, I will draw attention
                            to the tree through dialogue, providing subtle
                            hints about its importance.

                            The final challenge will bring together the rules
                            players have learned from the illustrations, the environment they
                            have explored, and the puzzles they solved.
                        </p>

                    </div>

                </div>

            </div>

        </article>
    );
}