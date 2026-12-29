// src/components/escape-room/EscapeRoomPlaytesting.jsx

import TesterVideo1 from "../../assets/images/escaperoom/tester_video_1.mp4";
import TesterVideo3 from "../../assets/images/escaperoom/strings.mp4";
import AutoPlayVideo from "../ui/AutoPlayVideo";

export default function EscapeRoomPlaytesting() {

    const observations = [
        {
            number: "01",
            label: "observation",
            title: "Not Everything Was Discoverable",
            color: "#985744",
            rotation: "md:-rotate-1",
            description: `The 3D-printed branch puzzle showed us that
                an idea could make sense to its designers
                while still being difficult for players to
                interpret. We found out that players did not immediately
                understand that the two branches needed
                to be combined.`,
        },
        {
            number: "02",
            label: "iteration",
            title: "Updating the Puzzle",
            color: "#857044",
            rotation: "md:rotate-1",
            description: `We responded by adding Polaroid-style images
                that suggested the relationship between the
                branches. The goal was not to reveal the
                answer, but to make the intended interaction
                easier to discover.`,
        },
        {
            number: "03",
            label: "feedback",
            title: "Memorable Feedback",
            color: "#536b46",
            rotation: "md:-rotate-1",
            description: `The Tree of Operations received particularly
                positive feedback during our testing. We were told that
                the players enjoyed the challenge of finding out how the puzzle interacted
                with the physical decorations.`,
        },
    ];

    const recordings = [
        {
            number: "01",
            video: TesterVideo1,
            title: "Laser-activated lighting",
            caption: "Cave lights turned on by laser pointer.",
        },
        {
            number: "02",
            video: TesterVideo3,
            title: "Combination-based mechanism",
            caption: "Small door opened by getting the correct combination.",
        },
    ];

    return (
        <section id="playtesting" className="mt-32 scroll-mt-20">

            <div className="cave-testing-notebook max-w-5xl md:-rotate-1">

                <p className="font-major-mono text-sm opacity-70">
                    06 / playtesting
                </p>

                <h2 className="mt-4 font-caslon text-5xl md:text-6xl">
                    Running Initial Playtests
                </h2>

                <div className="mt-8 flex flex-col items-start gap-8 md:flex-row md:items-center">

                    <p className="max-w-3xl flex-1 font-caslon text-lg leading-relaxed">
                        Before opening the experience to larger groups,
                        we ran 4 initial playtests with coworkers and friends.
                        Watching people interact with the puzzles gave us
                        a perspective that designing them ourselves could not.
                        It also gave us a better understanding of how
                        players interact with our more mechanical puzzles created using Arduino.
                    </p>

                    <div className="cave-test-count shrink-0">

                        <span className="font-caslon text-5xl">
                            04
                        </span>

                        <span className="mt-1 font-major-mono text-xs">
                            playtests
                        </span>

                    </div>

                </div>

            </div>

            <div className="mt-16">

                <div className="cave-title mb-8 text-[#fff8e7]">

                    <p className="font-major-mono text-sm">
                        recorded field footage
                    </p>

                </div>

                <div className="grid gap-8 md:grid-cols-2">

                    {recordings.map((recording) => (

                        <figure
                            key={recording.number}
                            className="cave-recording"
                        >

                            <div className="cave-filmstrip">

                                <div className="aspect-video overflow-hidden">

                                    <AutoPlayVideo src={recording.video} />

                                </div>

                            </div>

                            <figcaption className="px-2 pb-2 pt-5">

                                <p className="font-major-mono text-xs opacity-60">
                                    recording {recording.number}
                                </p>

                                <h3 className="mt-2 font-caslon text-2xl">
                                    {recording.title}
                                </h3>

                                <p className="mt-2 font-caslon text-lg italic">
                                    {recording.caption}
                                </p>

                            </figcaption>

                        </figure>

                    ))}

                </div>

            </div>

            <div className="mt-20">

                <div className="cave-title mb-10 text-[#fff8e7]">

                    <p className="font-major-mono text-sm">
                        findings from the field
                    </p>

                </div>

                <div className="grid gap-8 md:grid-cols-3">

                    {observations.map((observation) => (

                        <article
                            key={observation.number}
                            className={`cave-observation-note ${observation.rotation}`}
                            style={{
                                "--observation-color": observation.color,
                            }}
                        >

                            <p className="cave-observation-label font-major-mono text-xs">
                                {observation.number} / {observation.label}
                            </p>

                            <h3 className="mt-4 font-caslon text-3xl">
                                {observation.title}
                            </h3>

                            <div className="mt-5 border-t border-dashed border-[#87916d]/50 pt-5">

                                <p className="font-caslon text-lg leading-relaxed">
                                    {observation.description}
                                </p>

                            </div>

                        </article>

                    ))}

                </div>

            </div>

            <div className="cave-testing-reminder ml-auto mt-20 max-w-3xl md:rotate-1">

                <p className="font-major-mono text-sm opacity-70">
                    what's next →
                </p>

                <p className="mt-5 font-caslon text-xl italic leading-relaxed">
                    These tests were part of an ongoing design process, which
                    gave us an opportunity to observe player
                    behavior and refine the room.
                    We have now finalized the experience and hosted the escape room 
                    for 11 coworkers and 2 friends. 
                </p>

            </div>

        </section>
    );
}