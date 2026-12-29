// src/components/escape-room/EscapeRoomDetails.jsx

export default function EscapeRoomDetails() {
    return (
        <section className="expedition-record mt-16 max-w-4xl md:mr-16 md:ml-auto rotate-[0.5deg] font-caslon">

            <div className="flex items-center justify-between border-b border-[#827963] pb-4">
                <p className="font-major-mono text-xs md:text-sm">
                    expedition record
                </p>

                <p className="font-major-mono text-xs opacity-60">
                    no. 001
                </p>
            </div>

            <div className="mt-4 grid md:grid-cols-2">

                <div className="border-b border-dashed border-[#827963] py-6 md:border-r md:pr-6">
                    <p className="font-major-mono text-xs opacity-70">
                        project type
                    </p>

                    <p className="mt-2 text-xl">
                        Physical Escape Room
                    </p>
                </div>

                <div className="border-b border-dashed border-[#827963] py-6 md:pl-6">
                    <p className="font-major-mono text-xs opacity-70">
                        collaborators
                    </p>

                    <p className="mt-2 text-xl">
                        Ashtanyrein Duncan & Lin Khant Ko
                    </p>
                </div>

                <div className="border-b border-dashed border-[#827963] py-6 md:border-b-0 md:border-r md:pr-6">
                    <p className="font-major-mono text-xs opacity-70">
                        experience
                    </p>

                    <p className="mt-2 text-xl">
                        3 Themed Rooms / 9 Puzzles
                    </p>
                </div>

                <div className="py-6 md:pl-6">
                    <p className="font-major-mono text-xs opacity-70">
                        status
                    </p>

                    <div className="expedition-stamp mt-4">
                        <span className="font-major-mono text-lg">
                            completed
                        </span>

                        <span className="font-major-mono text-[10px]">
                            playtested
                        </span>
                    </div>
                </div>

            </div>
        </section>
    );
}