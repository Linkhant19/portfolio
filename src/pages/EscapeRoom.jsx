// src/pages/EscapeRoom.jsx

import { Link } from "react-router-dom";
import { useEffect } from "react";

import EscapeRoomNavigation from "../components/escape-room/EscapeRoomNavigation";

import EscapeRoomHero from "../components/escape-room/EscapeRoomHero";
import EscapeRoomDetails from "../components/escape-room/EscapeRoomDetails";
import EscapeRoomBeginnings from "../components/escape-room/EscapeRoomBeginnings";
import EscapeRoomConcept from "../components/escape-room/EscapeRoomConcept";
import EscapeRoomPuzzleDesign from "../components/escape-room/EscapeRoomPuzzleDesign";
import EscapeRoomFeaturedPuzzles from "../components/escape-room/EscapeRoomFeaturedPuzzles";
import EscapeRoomBuilding from "../components/escape-room/EscapeRoomBuilding";
import EscapeRoomPlaytesting from "../components/escape-room/EscapeRoomPlaytesting";
import EscapeRoomReflection from "../components/escape-room/EscapeRoomReflection";
import EscapeRoomBackground from "../assets/images/escaperoom/EscapeRoomCompliation.mp4";

export default function EscapeRoom() {

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="relative isolate min-h-screen px-6 py-20">
            <div
                aria-hidden="true"
                className="
                    pointer-events-none
                    fixed
                    inset-0
                    -z-10
                    overflow-hidden
                "
            >
                <video
                    src={EscapeRoomBackground}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="
                        h-full
                        w-full
                        object-cover
                        opacity-90
                        blur-[2px]
                    "
                />
            </div>
    
            <EscapeRoomNavigation />
    
            <div className="mx-auto max-w-6xl">
                <EscapeRoomHero />
                <EscapeRoomDetails />
                <EscapeRoomBeginnings />
                <EscapeRoomConcept />
                <EscapeRoomPuzzleDesign />
                <EscapeRoomFeaturedPuzzles />
                <EscapeRoomBuilding />
                <EscapeRoomPlaytesting />
                <EscapeRoomReflection />
    
                <div className="flex justify-center">
                    <Link
                        to="/?character=puzzleDesigner#projects"
                        className="cave-exit-sign font-major-mono text-sm"
                    >
                        ← Explore More Projects
                    </Link>
                </div>
            </div>
    
        </main>
    );
}