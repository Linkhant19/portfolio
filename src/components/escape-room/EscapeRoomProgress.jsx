// src/components/escape-room/EscapeRoomProgress.jsx
// the progress slideshow to show the gradual progression of our project

import { useEffect, useState } from "react";

import EmptyOne from "../../assets/images/escaperoom/empty_room_1.jpg";
import EmptyTwo from "../../assets/images/escaperoom/empty_room_2.jpg";
import EmptyThree from "../../assets/images/escaperoom/empty_room_3.jpg";

import ProgressOne from "../../assets/images/escaperoom/progress_room_1.jpg";
import ProgressTwo from "../../assets/images/escaperoom/progress_room_2.jpg";
import ProgressThree from "../../assets/images/escaperoom/progress_room_3.jpg";

const roomPhotos = [
    {
        room: "The Woodland Cave",
        before: EmptyOne,
        progress: ProgressOne,
    },
    {
        room: "The Creature Cavern",
        before: EmptyTwo,
        progress: ProgressTwo,
    },
    {
        room: "The Crystal Chamber",
        before: EmptyThree,
        progress: ProgressThree,
    },
];

export default function EscapeRoomProgress() {

    const [currentImage, setCurrentImage] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);

    useEffect(() => {

        if (!isPlaying) return;

        const interval = setInterval(() => {

            setCurrentImage((previousImage) =>
                (previousImage + 1) % roomPhotos.length
            );

        }, 1700);

        return () => clearInterval(interval);

    }, [isPlaying, currentImage]);

    const currentRoom = roomPhotos[currentImage];

    function previousRoom() {
        setIsPlaying(false);

        setCurrentImage((previousImage) =>
            (previousImage - 1 + roomPhotos.length) % roomPhotos.length
        );
    }

    function nextRoom() {
        setIsPlaying(false);

        setCurrentImage((previousImage) =>
            (previousImage + 1) % roomPhotos.length
        );
    }

    function selectRoom(index) {
        setIsPlaying(false);
        setCurrentImage(index);
    }

    return (
        <div className="cave-construction-archive w-full">

            <div className="flex flex-wrap items-center justify-between gap-4">

                <p className="font-major-mono text-xs opacity-70">
                    construction archive
                </p>

                <p className="font-major-mono text-sm opacity-60">
                    {String(currentImage + 1).padStart(2, "0")}
                    {" / "}
                    {String(roomPhotos.length).padStart(2, "0")}
                </p>

            </div>

            <div className="mt-6">

                <p className="font-major-mono text-xs opacity-60">
                    the transformation
                </p>

                <h3 className="mt-2 font-caslon text-4xl md:text-5xl">
                    {currentRoom.room}
                </h3>

            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">

                <figure className="cave-archive-photo">

                    <div className="aspect-video overflow-hidden bg-[#c5b9a3]">

                        <img
                            key={currentRoom.before}
                            src={currentRoom.before}
                            alt={`${currentRoom.room} before construction`}
                            className="cave-archive-image h-full w-full object-cover"
                        />

                    </div>

                    <figcaption className="mt-4 px-2">

                        <p className="font-major-mono text-xs opacity-70">
                            01 / before
                        </p>

                        <p className="mt-2 font-caslon text-lg italic">
                            The original basement
                        </p>

                    </figcaption>

                </figure>

                <figure className="cave-archive-photo">

                    <div className="aspect-video overflow-hidden bg-[#c5b9a3]">

                        <img
                            key={currentRoom.progress}
                            src={currentRoom.progress}
                            alt={`${currentRoom.room} during construction`}
                            className="cave-archive-image h-full w-full object-cover"
                        />

                    </div>

                    <figcaption className="mt-4 px-2">

                        <p className="font-major-mono text-xs opacity-70">
                            02 / in progress
                        </p>

                        <p className="mt-2 font-caslon text-lg italic">
                            Building the escape room
                        </p>

                    </figcaption>

                </figure>

            </div>

            <div className="mt-8 border-t border-[#a99575] pt-5">

                <div className="flex flex-wrap items-center justify-between gap-4">

                    <button
                        type="button"
                        onClick={previousRoom}
                        className="cave-archive-button font-major-mono text-xs"
                    >
                        ← previous
                    </button>

                    <div className="flex items-center gap-3">

                        {roomPhotos.map((room, index) => (

                            <button
                                key={room.room}
                                type="button"
                                onClick={() => selectRoom(index)}
                                aria-label={`Show ${room.room}`}
                                aria-pressed={currentImage === index}
                                className="flex h-8 w-8 cursor-pointer items-center justify-center"
                            >

                                <span
                                    className={`
                                        h-2.5 w-2.5 rounded-full
                                        transition-colors duration-300
                                        ${currentImage === index
                                            ? "bg-[#786044]"
                                            : "bg-[#c5b69b]"}
                                    `}
                                />

                            </button>

                        ))}

                    </div>

                    <button
                        type="button"
                        onClick={nextRoom}
                        className="cave-archive-button font-major-mono text-xs"
                    >
                        next →
                    </button>

                </div>

                <div className="mt-4 flex justify-center">

                    <button
                        type="button"
                        onClick={() => setIsPlaying((previous) => !previous)}
                        className="cave-archive-button font-major-mono text-xs"
                    >
                        {isPlaying ? "Ⅱ pause slideshow" : "▷ play slideshow"}
                    </button>

                </div>

            </div>

        </div>

    );
}