"use client";
import { usePlan } from "@/context/PlanContext";
import { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
type SortOption = "duration" | "calories" | "rating";
const MyPlanContent = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const activeTab = searchParams.get("tab") === "saved"
        ? "saved"
        : "plan";
    const [sortBy, setSortBy] = useState<SortOption>("duration");
    const {
        plan,
        saved,
        removeFromPlan,
        removeFromSaved,
        markAsDone,
        addToPlan
    } = usePlan();
    const totalExercises = plan.length;
    const totalMinutes = plan.reduce(
        (total, workout) => total + workout.duration,
        0
    );
    const totalCalories = plan.reduce(
        (total, workout) => total + workout.caloriesBurned,
        0
    );
    const sortWorkouts = <T extends {
        duration: number;
        caloriesBurned: number;
        rating: number;
    }>(workouts: T[]) => {
        return [...workouts].sort((a, b) => {
            if (sortBy === "duration") {
                return a.duration - b.duration;
            }
            if (sortBy === "calories") {
                return b.caloriesBurned - a.caloriesBurned;
            }
            return b.rating - a.rating;
        });
    };
    const sortedPlan = sortWorkouts(plan);
    const sortedSaved = sortWorkouts(saved);
    return (
        <main className="mx-auto max-w-[1380px] px-5 py-12 md:px-8">
            <h1 className="font-heading text-4xl font-bold text-white">
                MY PLAN
            </h1>
            <p className="mt-2 text-sm text-gray-400">
                Cap of five lifts for today. Finish them, then load more.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-[#222630] bg-[#15171D] p-5">
                    <p className="text-xs font-medium text-gray-400">
                        Exercises
                    </p>
                    <h2 className="mt-1 font-heading text-3xl font-bold text-[#C6FF00]">
                        {totalExercises}
                    </h2>
                </div>
                <div className="rounded-xl border border-[#222630] bg-[#15171D] p-5">
                    <p className="text-xs font-medium text-gray-400">
                        Minutes
                    </p>
                    <h2 className="mt-1 font-heading text-3xl font-bold text-white">
                        {totalMinutes}
                    </h2>
                </div>
                <div className="rounded-xl border border-[#222630] bg-[#15171D] p-5">
                    <p className="text-xs font-medium text-gray-400">
                        Calories
                    </p>
                    <h2 className="mt-1 font-heading text-3xl font-bold text-white">
                        {totalCalories}
                    </h2>
                </div>
            </div>
            <div className="mt-8 flex gap-3 border-b border-white/10">
                <button
                    onClick={() => router.push("/my-plan?tab=plan")}
                    className={`border-b-2 px-5 py-3 text-sm font-semibold transition ${activeTab === "plan"
                        ? "border-[#C6FF00] text-[#C6FF00]"
                        : "border-transparent text-gray-400 hover:text-white"
                        }`}
                >
                    Today's Plan ({plan.length})
                </button>
                <button
                    onClick={() => router.push("/my-plan?tab=saved")}
                    className={`border-b-2 px-5 py-3 text-sm font-semibold transition ${activeTab === "saved"
                        ? "border-[#C6FF00] text-[#C6FF00]"
                        : "border-transparent text-gray-400 hover:text-white"
                        }`}
                >
                    Saved ({saved.length})
                </button>
            </div>
            <div className="mt-8">
                {activeTab === "plan" && (
                    <div>
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div>
                                <h2 className="font-heading text-2xl font-bold text-white">
                                    TODAY'S WORKOUTS
                                </h2>
                                <p className="mt-2 text-sm text-gray-400">
                                    You have {plan.length} workouts in your plan.
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <label htmlFor="plan-sort" className="text-sm text-gray-400">
                                    Sort By:
                                </label>
                                <select
                                    id="plan-sort"
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                                    className="cursor-pointer rounded-lg border border-white/10 bg-[#15171D] px-4 py-2 text-sm text-white outline-none focus:border-[#C6FF00]"
                                >
                                    <option value="duration">Duration</option>
                                    <option value="calories">Calories</option>
                                    <option value="rating">Rating</option>
                                </select>
                            </div>
                        </div>
                        {plan.length === 0 ? (
                            <div className="mt-6 flex min-h-[220px] flex-col items-center justify-center rounded-xl border border-white/10 bg-[#15171D] px-5 text-center">
                                <h3 className="font-heading text-xl font-bold text-white">
                                    NOTHING HERE YET
                                </h3>
                                <p className="mt-2 text-sm text-gray-400">
                                    Browse the library and add a lift to get today moving.
                                </p>
                                <Link
                                    href="/#library"
                                    className="mt-5 rounded-full bg-[#C6FF00] px-6 py-3 text-sm font-bold text-black transition hover:bg-[#b5e600]"
                                >
                                    Go to workouts
                                </Link>
                            </div>
                        ) : (
                            <div className="mt-6 space-y-3">
                                {sortedPlan.map((workout) => (
                                    <div
                                        key={workout.id}
                                        className="flex flex-col gap-4 rounded-xl border border-[#222630] bg-[#15171D] p-4 md:flex-row md:items-center"
                                    >
                                        <Image
                                            src={workout.image}
                                            alt={workout.name}
                                            width={100}
                                            height={80}
                                            className="h-20 w-full rounded-lg object-cover md:w-24"
                                        />
                                        <div className="min-w-0 flex-1">
                                            <h3 className="font-heading text-lg font-bold text-white">
                                                {workout.name}
                                            </h3>
                                            <p className="text-sm text-gray-400">
                                                {workout.equipment}
                                            </p>
                                            <div className="mt-2 flex flex-wrap gap-3 text-xs text-gray-400">
                                                <span>◷ {workout.duration} min</span>
                                                <span>⚡ {workout.caloriesBurned} kcal</span>
                                                <span>★ {workout.rating}</span>
                                            </div>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <Link
                                                href={`/workout/${workout.id}`}
                                                className="rounded-full border border-white/20 px-3 py-2 text-xs text-white hover:bg-white/10"
                                            >
                                                View Details
                                            </Link>
                                            <button
                                                onClick={() => markAsDone(workout.id)}
                                                disabled={workout.isDone}
                                                className="rounded-full bg-[#C6FF00] px-3 py-2 text-xs font-bold text-black hover:bg-[#b5e600] disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                {workout.isDone
                                                    ? "✓ Completed"
                                                    : "✓ Mark as Done"}
                                            </button>
                                            <button
                                                onClick={() => removeFromPlan(workout.id)}
                                                className="rounded-full px-2 py-2 text-sm text-gray-400 hover:bg-red-500/10 hover:text-red-400"
                                                aria-label={`Remove ${workout.name}`}
                                                title="Remove workout"
                                            >
                                                ✕
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
                {activeTab === "saved" && (
                    <div>
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div>
                                <h2 className="font-heading text-2xl font-bold text-white">
                                    SAVED WORKOUTS
                                </h2>
                                <p className="mt-2 text-sm text-gray-400">
                                    You have {saved.length} saved workouts.
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <label htmlFor="saved-sort" className="text-sm text-gray-400">
                                    Sort By:
                                </label>
                                <select
                                    id="saved-sort"
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                                    className="cursor-pointer rounded-lg border border-white/10 bg-[#15171D] px-4 py-2 text-sm text-white outline-none focus:border-[#C6FF00]"
                                >
                                    <option value="duration">Duration</option>
                                    <option value="calories">Calories</option>
                                    <option value="rating">Rating</option>
                                </select>
                            </div>
                        </div>
                        {saved.length === 0 ? (
                            <div className="mt-6 rounded-2xl border border-white/10 bg-[#15171D] px-5 py-16 text-center">
                                <h3 className="font-heading text-2xl font-bold">
                                    NO SAVED WORKOUTS
                                </h3>
                                <p className="mt-2 text-gray-400">
                                    Save your favorite workouts to find them here.
                                </p>
                                <Link
                                    href="/#library"
                                    className="mt-6 inline-block rounded-full bg-[#C6FF00] px-6 py-3 font-bold text-black transition hover:bg-[#b5eb00]"
                                >
                                    Go to Workouts
                                </Link>
                            </div>
                        ) : (
                            <div className="mt-6 space-y-4">
                                {sortedSaved.map((workout) => {
                                    const alreadyAdded = plan.some(
                                        (item) => item.id === workout.id
                                    );
                                    const isPlanFull = plan.length >= 5;
                                    return (
                                        <div
                                            key={workout.id}
                                            className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#15171D] p-4 md:flex-row md:items-center"
                                        >
                                            <Image
                                                src={workout.image}
                                                width={160}
                                                height={120}
                                                alt={workout.name}
                                                className="h-32 w-full rounded-xl object-cover md:w-40"
                                            />
                                            <div className="flex-1">

                                                <h3 className="font-heading text-xl font-bold">
                                                    {workout.name}
                                                </h3>
                                                <p className="mt-1 text-sm text-gray-400">
                                                    {workout.equipment}
                                                </p>
                                                <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-300">
                                                    <span>
                                                        {workout.duration} min
                                                    </span>
                                                    <span>
                                                        {workout.caloriesBurned} kcal
                                                    </span>
                                                    <span>
                                                        ★ {workout.rating}
                                                    </span>
                                                </div>

                                            </div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <Link
                                                    href={`/workout/${workout.id}`}
                                                    className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold transition hover:bg-white/10"
                                                >
                                                    View Details
                                                </Link>
                                                <button
                                                    onClick={() => addToPlan(workout)}
                                                    disabled={alreadyAdded || isPlanFull}
                                                    className="rounded-full bg-[#C6FF00] px-4 py-2 text-sm font-bold text-black transition hover:bg-[#b5eb00] disabled:cursor-not-allowed disabled:opacity-40"
                                                >
                                                    {alreadyAdded
                                                        ? "Already Added"
                                                        : isPlanFull
                                                            ? "Plan Full"
                                                            : "Add to Plan"}
                                                </button>
                                                <button
                                                    onClick={() => removeFromSaved(workout.id)}
                                                    className="rounded-full border border-red-500/30 px-4 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </main>
    );
};

const MyPlanPage = () => {
    return (
        <Suspense fallback={<div className="p-10 text-center">Loading...</div>}>
            <MyPlanContent />
        </Suspense>
    );
};

export default MyPlanPage;
