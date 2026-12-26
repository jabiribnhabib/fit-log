"use client";
import { useEffect, useState } from "react";
import { getAllWorkouts } from "@/lib/api";
import { Workout } from "@/types";
import WorkoutCards from "./WorkoutCards";
const LibrarySection = () => {
    const [workouts, setWorkouts] = useState<Workout[]>([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchWorkouts = async () => {
            try {
                const data = await getAllWorkouts();
                setWorkouts(data);
            } catch (error) {
                console.error("Failed to fetch workouts:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchWorkouts();
    }, []);
    return (
        <section id="library" className="mx-auto max-w-[1380px] px-5 py-16 md:px-8">

            <div className="mb-10">
                <h2 className="font-heading text-4xl font-bold text-white">
                    THE LIBRARY
                </h2>

                <p className="mt-2 font-body text-sm text-gray-400">
                    Twelve lifts covering every major muscle group.
                </p>
            </div>

            {loading ? (
                <div className="flex justify-between py-20">
                    <span className="loading loading-spinner loading-lg text-[#C6FF00]"></span>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {workouts.map((workout) => (
                        <WorkoutCards
                            key={workout.id}
                            workout={workout}
                        />
                    ))}
                </div>
            )}

        </section>
    );
};

export default LibrarySection;
