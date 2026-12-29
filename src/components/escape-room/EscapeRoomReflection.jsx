// src/components/escape-room/EscapeRoomReflection.jsx

import EventPhotoStack from "../portfolio/EventPhotoStack";

import HostingPhoto1 from "../../assets/images/escaperoom/hosting_1.jpg";
import HostingPhoto2 from "../../assets/images/escaperoom/hosting_2.jpg";
import HostingPhoto3 from "../../assets/images/escaperoom/hosting_3.jpg";
import HostingPhoto4 from "../../assets/images/escaperoom/hosting_4.jpg";
import HostingPhoto5 from "../../assets/images/escaperoom/hosting_5.jpg";
import HostingPhoto6 from "../../assets/images/escaperoom/hosting_6.jpg";
import HostingPhoto7 from "../../assets/images/escaperoom/hosting_7.jpg";
import HostingPhoto8 from "../../assets/images/escaperoom/hosting_8.jpg";
import HostingPhoto9 from "../../assets/images/escaperoom/hosting_9.jpg";
import HostingPhoto10 from "../../assets/images/escaperoom/hosting_10.jpg";
import HostingPhoto11 from "../../assets/images/escaperoom/hosting_11.jpg";
import HostingPhoto12 from "../../assets/images/escaperoom/hosting_12.jpg";


export default function EscapeRoomReflection() {
    const hostingGallery = {
        presentation: "photo-stack",
        description: "Finally, bringing our adventure to life.",
        photos: [
            HostingPhoto1,
            HostingPhoto2,
            HostingPhoto3,
            HostingPhoto4,
            HostingPhoto5,
            HostingPhoto6,
            HostingPhoto7,
            HostingPhoto8,
            HostingPhoto9,
            HostingPhoto10,
            HostingPhoto11,
            HostingPhoto12,
        ],
    };

    return (
        <section
            id="reflection"
            className="mt-32 mb-24 scroll-mt-20"
        >

            <div className="grid items-start gap-12 lg:grid-cols-2">

                <div className="min-w-0 space-y-16">

                    <article className="cave-reflection-journal lg:-rotate-1">

                        <p className="font-major-mono text-sm opacity-70">
                            07 / reflection
                        </p>

                        <h2 className="mt-4 font-caslon text-5xl md:text-6xl">
                            What I Learned
                        </h2>

                        <div className="mt-10 space-y-6 font-caslon text-lg leading-relaxed">

                            <p>
                                Taking on this particular project was a new challenge
                                for both of us and taught us a lot about
                                the puzzle design process and user experience.
                            </p>

                            <p>
                                Some of the ideas and solutions that felt obvious to us
                                as designers were interpreted very
                                differently by the players. Watching people
                                interact with the room made me think more
                                carefully about discoverability, feedback,
                                pacing, and how much information a player
                                needs at any given moment. It allowed me to understand
                                the puzzles in different perspectives and creatively integrate
                                more hints into the environment.
                            </p>

                            <p>
                                I also learned how much the environment
                                itself can become part of an interaction.
                                The strongest moments were not always
                                isolated and difficult puzzles, but moments when the
                                physical space, story, and puzzle mechanics
                                worked together.
                            </p>

                        </div>

                        <div className="cave-reflection-ending mt-12">

                            <span className="font-caslon text-xl italic">
                                End of the expedition.
                            </span>

                        </div>

                    </article>

                    <div className="mx-auto w-full max-w-md px-4">
                        <EventPhotoStack project={hostingGallery} />
                    </div>

                </div>

                <div className="space-y-12 lg:pt-12">

                    <article className="cave-revision-notes lg:rotate-1">

                        <p className="font-major-mono text-xs opacity-70">
                            notes for a future build
                        </p>

                        <h3 className="mt-4 font-caslon text-4xl">
                            If I Built It Again
                        </h3>

                        <div className="mt-6 space-y-6 font-caslon text-lg leading-relaxed">

                            <p>
                                If I built this experience again, I would bring players into the design process
                                much earlier through structured playtesting and observation.
                                I would test not only whether a puzzle can be solved, but also whether players understand
                                what they can interact with, receive enough feedback from the environment,
                                and feel supported without having the solution revealed too quickly.
                            </p>

                            <p>
                                I would also design more intentionally for accessibility by considering
                                different levels of mobility, vision, hearing, and prior puzzle experience.
                                I am interested in exploring how hints, alternative interaction methods,
                                and environmental cues could make an immersive experience
                                more inclusive without taking away from the challenge or sense of discovery.
                            </p>

                        </div>

                    </article>

                    <article className="cave-future-letter lg:-rotate-1">

                        <p className="font-major-mono text-xs opacity-70">
                            the next adventure
                        </p>

                        <h3 className="mt-4 font-caslon text-4xl">
                            What I Want to Explore Next
                        </h3>

                        <div className="mt-6 space-y-6 font-caslon text-lg leading-relaxed">

                            <p>
                                I would like to design more interactive experiences
                                that combine technology, perspectives, puzzles, storytelling,
                                and human experience.
                            </p>

                            <p>
                                I would also like to take on a bigger project after
                                more research and experience. It would also be interesting to
                                apply this to a non-escape room setting like a Murder Mystery Experience.
                                Or a VR escape room in a physical space.
                            </p>

                        </div>

                        <div
                            aria-hidden="true"
                            className="mt-8 text-end font-caslon text-4xl opacity-60"
                        >
                            🎓
                        </div>

                    </article>

                </div>

            </div>

        </section>
    );
}