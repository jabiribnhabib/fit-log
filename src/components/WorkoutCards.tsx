import { Workout } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { FaRegClock, FaRegStar } from "react-icons/fa";
import { SlEnergy } from "react-icons/sl";

const WorkoutCards = ({ workout }: { workout: Workout }) => {
    return (
        <Link
            href={`/workout/${workout.id}`}
            className="group block h-full"
        >
            <article className="h-full overflow-hidden rounded-2xl border border-[#222630] bg-[#15171D] transition-all duration-300 hover:-translate-y-2
            hover:border-[#C6FF00]/50 hover:shadow-[0_12px_35px_rgba(198,255,0,0.08)]">
                <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                        src={workout.image}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        alt={workout.name}
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-3 top-3 rounded-full border border-white/10 bg-black/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide
                    text-[#C6FF00] backdrop-blur-md">
                        {workout.difficulty}
                    </span>
                </div>
                <div className="flex h-[calc(100%-auto)] flex-col p-5">
                    <div className="mb-4 flex flex-wrap gap-2">
                        {workout.muscleGroups.map((muscle, index) => (
                            <span
                                key={`${muscle}-${index}`}
                                className="rounded-full bg-[#C6FF00]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#C6FF00]"
                            >
                                {muscle}
                            </span>
                        ))}
                    </div>
                    <div className="mb-5">
                        <h2 className="line-clamp-2 min-h-[3.5rem] font-heading text-2xl font-bold text-white transition-colors group-hover:text-[#C6FF00]">
                            {workout.name}
                        </h2>

                        <p className="mt-2 line-clamp-1 text-sm text-gray-400">
                            {workout.equipment}
                        </p>
                    </div>
                    <div className="mt-auto grid grid-cols-3 gap-2 border-t border-white/10 pt-4">

                        <div className="flex flex-col items-center gap-2 text-gray-400">
                            <FaRegClock className="text-lg text-[#C6FF00]" />
                            <span className="text-xs font-medium">
                                {workout.duration} min
                            </span>
                        </div>

                        <div className="flex flex-col items-center gap-2 border-x border-white/10 text-gray-400">
                            <SlEnergy className="text-lg text-[#C6FF00]" />
                            <span className="text-xs font-medium">
                                {workout.caloriesBurned} kcal
                            </span>
                        </div>

                        <div className="flex flex-col items-center gap-2 text-gray-400">
                            <FaRegStar className="text-lg text-[#C6FF00]" />
                            <span className="text-xs font-medium">
                                {workout.rating} / 5
                            </span>
                        </div>

                    </div>
                </div>
            </article>
        </Link>
    );
};

export default WorkoutCards;
