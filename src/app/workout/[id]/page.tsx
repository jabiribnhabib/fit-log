import { getSingleWorkout } from "@/lib/api";
import { Workout } from "@/types";
import { notFound } from "next/navigation";
import Image from "next/image";
import WorkoutActions from "./WorkoutActions";

const WorkoutDetailsPage = async ({
    params,
}: {
    params: Promise<{ id: string }>;
}) => {
    const { id } = await params;
    const workout: Workout = await getSingleWorkout(Number(id));
    if (!workout) {
        notFound();
    }
    return (
        <main className="mx-auto max-w-[1380px] px-5 py-12 md:px-8">

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">

                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10">
                    <Image
                        src={workout.image}
                        alt={workout.name}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                    />
                </div>
                <div className="flex flex-col">
                    <h1 className="font-heading text-3xl font-extrabold uppercase text-white md:text-4xl">
                        {workout.name}
                    </h1>
                    <p className="mt-3 text-sm leading-6 text-gray-400">
                        {workout.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                        {workout.muscleGroups.map((muscle) => (
                            <span
                                key={muscle}
                                className="rounded-full bg-[#C6FF00] px-3 py-1 text-xs font-bold uppercase text-[#151619]"
                            >
                                {muscle}
                            </span>
                        ))}
                    </div>
                    <div className="mt-5 overflow-hidden rounded-xl border border-[#222630] bg-[#15171D]">
                        {[
                            { label: "EQUIPMENT", value: workout.equipment },
                            { label: "DIFFICULTY", value: workout.difficulty },
                            { label: "SETS", value: workout.sets },
                            { label: "REPS", value: workout.reps },
                            { label: "DURATION", value: `${workout.duration} min` },
                            { label: "CALORIES", value: `${workout.caloriesBurned} kcal` },
                            { label: "RATING", value: workout.rating },
                        ].map((item) => (
                            <div
                                key={item.label}
                                className="flex items-center justify-between border-b border-white/5 px-4 py-3 last:border-b-0"
                            >
                                <span className="text-xs font-semibold text-gray-400">
                                    {item.label}
                                </span>
                                <span className="text-sm font-medium text-white">
                                    {item.value}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6">
                        <h2 className="font-heading text-lg font-bold text-white">
                            INSTRUCTIONS
                        </h2>
                        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-gray-400">
                            {workout.instructions.map((instruction, index) => (
                                <li key={index}>
                                    {instruction}
                                </li>
                            ))}
                        </ol>
                    </div>
                    <WorkoutActions workout={workout} />
                </div>
            </div>
        </main>
    );
};

export default WorkoutDetailsPage;
