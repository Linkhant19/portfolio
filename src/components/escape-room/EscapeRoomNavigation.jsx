// src/components/escape-room/EscapeRoomNavigation.jsx

import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const sections = [
    { id: "overview", label: "Overview", number: "00" },
    { id: "beginning", label: "The Beginning", number: "01" },
    { id: "concept", label: "The Concept", number: "02" },
    { id: "puzzle-design", label: "Puzzle Design", number: "03" },
    { id: "featured-puzzles", label: "Featured Puzzles", number: "04" },
    { id: "building", label: "Building the Caves", number: "05" },
    { id: "playtesting", label: "Playtesting", number: "06" },
    { id: "reflection", label: "Reflection", number: "07" },
];

export default function EscapeRoomNavigation() {

    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("overview");

    const menuButtonRef = useRef(null);
    const closeButtonRef = useRef(null);
    const panelRef = useRef(null);

    const activeIndex = sections.findIndex(
        (section) => section.id === activeSection
    );

    const currentSection = sections[activeIndex];

    const progress = ((activeIndex + 1) / sections.length) * 100;

    useEffect(() => {

        function updateActiveSection() {

            const offset = window.innerHeight * 0.3;

            let currentSection = sections[0].id;

            sections.forEach((section) => {

                const element = document.getElementById(section.id);

                if (
                    element &&
                    element.getBoundingClientRect().top <= offset
                ) {
                    currentSection = section.id;
                }

            });

            setActiveSection(currentSection);
        }

        window.addEventListener("scroll", updateActiveSection, {
            passive: true,
        });

        window.addEventListener("resize", updateActiveSection);

        updateActiveSection();

        return () => {
            window.removeEventListener("scroll", updateActiveSection);
            window.removeEventListener("resize", updateActiveSection);
        };

    }, []);


    /* to handle our keyboard navigation */

    useEffect(() => {

        if (!isOpen) return;

        closeButtonRef.current?.focus();

        function handleKeyDown(event) {

            if (event.key === "Escape") {
                setIsOpen(false);
                menuButtonRef.current?.focus();
            }

            if (event.key === "Tab") {

                const focusableElements =
                    panelRef.current?.querySelectorAll(
                        "button, a[href]"
                    );

                if (!focusableElements?.length) return;

                const first = focusableElements[0];

                const last =
                    focusableElements[focusableElements.length - 1];

                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (
                    !event.shiftKey &&
                    document.activeElement === last
                ) {
                    event.preventDefault();
                    first.focus();
                }
            }
        }

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };

    }, [isOpen]);


    function closeGuide() {
        setIsOpen(false);
        menuButtonRef.current?.focus();
    }


    return (
        <>
            <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="Open expedition guide"
                aria-expanded={isOpen}
                aria-controls="expedition-guide"
                className="
                    cave-guide-trigger
                    fixed right-4 top-4 z-40
                    cursor-pointer text-left
                    w-[140px] sm:w-[250px]
                    sm:right-6 sm:top-6
                "
            >

                <div className="flex items-center justify-between gap-3">
                    <div>
                        <p className="font-major-mono text-[10px] opacity-70">

                            {currentSection.number}

                            <span className="hidden sm:inline">
                                {" / "}
                                {currentSection.label}
                            </span>

                        </p>
                    </div>

                    <span
                        aria-hidden="true"
                        className="text-2xl"
                    >
                        ☰
                    </span>

                </div>

                <div
                    aria-hidden="true"
                    className="cave-guide-progress mt-3"
                >

                    <div
                        className="cave-guide-progress-fill"
                        style={{ width: `${progress}%` }}
                    />

                </div>

            </button>

            <div
                aria-hidden="true"
                onClick={closeGuide}
                className={`
                    fixed inset-0 z-50
                    cursor-pointer bg-black/50
                    backdrop-blur-[2px]
                    transition-opacity duration-300
                    ${
                        isOpen
                            ? "pointer-events-auto opacity-100"
                            : "pointer-events-none opacity-0"
                    }
                `}
            />

            <aside
                ref={panelRef}
                id="expedition-guide"
                role="dialog"
                aria-modal={isOpen ? true : undefined}
                aria-labelledby="expedition-guide-title"
                inert={!isOpen}
                className={`
                    cave-guide-panel
                    fixed right-0 top-0 z-[60]
                    h-dvh w-full max-w-sm
                    overflow-y-auto overscroll-contain
                    px-6 py-8 sm:px-8
                    transition-transform duration-300
                    ${
                        isOpen
                            ? "translate-x-0"
                            : "translate-x-full"
                    }
                `}
            >

                <div className="flex items-center justify-between gap-4">

                    <p className="font-major-mono text-xs opacity-70">
                        expedition guide
                    </p>

                    <button
                        ref={closeButtonRef}
                        type="button"
                        onClick={closeGuide}
                        aria-label="Close expedition guide"
                        className="cursor-pointer font-major-mono text-xs hover:opacity-60"
                    >
                        ✕ close
                    </button>

                </div>

                <div className="mt-6 border-t border-[#a99575] pt-6">

                    <p className="font-major-mono text-xs opacity-60">
                        case study / 2026
                    </p>

                    <h2
                        id="expedition-guide-title"
                        className="mt-3 font-caslon text-4xl"
                    >
                        The Caves:
                        <br />
                        A World Below
                    </h2>

                </div>

                <div className="mt-8">

                    <div className="mb-3 flex items-center justify-between">

                        <p className="font-major-mono text-xs opacity-70">
                            expedition progress
                        </p>

                        <p className="font-major-mono text-xs">

                            {String(activeIndex + 1).padStart(2, "0")}
                            {" / "}
                            {String(sections.length).padStart(2, "0")}

                        </p>

                    </div>

                    <div
                        className="cave-guide-progress"
                        role="progressbar"
                        aria-label="Current chapter position"
                        aria-valuemin={1}
                        aria-valuemax={sections.length}
                        aria-valuenow={activeIndex + 1}
                    >

                        <div
                            className="cave-guide-progress-fill"
                            style={{ width: `${progress}%` }}
                        />

                    </div>

                </div>

                <nav
                    aria-label="Case study chapters"
                    className="mt-8"
                >

                    <ul className="cave-guide-trail space-y-1">

                        {sections.map((section, index) => {

                            const isActive =
                                activeSection === section.id;

                            const isPassed =
                                index < activeIndex;

                            return (

                                <li key={section.id}>

                                    <a
                                        href={`#${section.id}`}
                                        onClick={closeGuide}
                                        aria-current={
                                            isActive
                                                ? "location"
                                                : undefined
                                        }
                                        className={`
                                            cave-guide-link
                                            ${isActive
                                                ? "cave-guide-link-active"
                                                : ""}
                                        `}
                                    >

                                        <span className="w-3 shrink-0 font-major-mono text-xs opacity-60">
                                            {section.number}
                                        </span>

                                        <span
                                            aria-hidden="true"
                                            className={`
                                                cave-guide-marker
                                                ${isActive
                                                    ? "cave-guide-marker-active"
                                                    : ""}
                                                ${isPassed
                                                    ? "cave-guide-marker-passed"
                                                    : ""}
                                            `}
                                        >

                                            {isPassed && (
                                                <span className="text-[10px]">
                                                    ✓
                                                </span>
                                            )}

                                        </span>

                                        <span className="flex-1 font-caslon text-xl">
                                            {section.label}
                                        </span>

                                        {isActive && (
                                            <span
                                                aria-hidden="true"
                                                className="text-[#647653]"
                                            >
                                                ←
                                            </span>
                                        )}

                                    </a>

                                </li>

                            );
                        })}

                    </ul>

                </nav>

                <div className="mt-8 border-t border-[#a99575] pt-6">

                    <p className="font-major-mono text-[10px] opacity-60">
                        leaving the caves?
                    </p>

                    <Link
                        to="/?character=puzzleDesigner#projects"
                        className="
                            mt-3 inline-block
                            font-caslon text-xl
                            transition-opacity hover:opacity-60
                        "
                    >
                        ← Return to Character Select
                    </Link>

                </div>

            </aside>

        </>
    );
}