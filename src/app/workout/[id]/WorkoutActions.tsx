"use client";
import { Workout } from "@/types";
import { usePlan } from "@/context/PlanContext";
import { LuBookmark, LuCalendarDays } from "react-icons/lu";

const WorkoutActions = ({ workout }: { workout: Workout }) => {
    const {
        plan,
        saved,
        addToPlan,
        addToSaved
    } = usePlan();
    const alreadyAdded = plan.some(
        (item) => item.id === workout.id
    );
    const alreadySaved = saved.some(
        (item) => item.id === workout.id
    );
    return (
        <div className="mt-7 flex flex-wrap gap-3">
            <button
                type="button"
                onClick={() => addToPlan(workout)}
                disabled={alreadyAdded || plan.length >= 5}
                className="flex items-center gap-2 rounded-lg bg-[#C6FF00] px-4 py-3 text-sm font-bold text-black transition hover:bg-[#b5e600] disabled:cursor-not-allowed disabled:opacity-50"
            >
                <LuCalendarDays />
                {alreadyAdded ? "Already Added" : "Add to today's plan"}
            </button>
            <button
                type="button"
                onClick={() => addToSaved(workout)}
                disabled={alreadySaved}
                className="flex items-center gap-2 rounded-lg border border-[#343943] px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50"
            >
                <LuBookmark />
                {alreadySaved ? "Already Saved" : "Save for later"}
            </button>
        </div>
    );
};

export default WorkoutActions;