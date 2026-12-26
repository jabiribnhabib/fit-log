"use client";
import {
    createContext,
    useContext,
    useState,
    useEffect,
    ReactNode
} from "react";
import { Workout, PlanWorkout } from "@/types";
import toast from "react-hot-toast";
interface PlanContextType {
    plan: PlanWorkout[];
    saved: Workout[];
    addToPlan: (workout: Workout) => void;
    addToSaved: (workout: Workout) => void;
    removeFromPlan: (id: number) => void;
    removeFromSaved: (id: number) => void;
    markAsDone: (id: number) => void;
}
const PlanContext = createContext<PlanContextType | undefined>(undefined);
const PlanProvider = ({ children }: { children: ReactNode }) => {
    const [plan, setPlan] = useState<PlanWorkout[]>([]);
    const [saved, setSaved] = useState<Workout[]>([]);
    const [isHydrated, setIsHydrated] = useState(false);
    useEffect(() => {
        try {
            const storedPlan = localStorage.getItem("fitlog-plan");
            const storedSaved = localStorage.getItem("fitlog-saved");
            if (storedPlan) {
                const parsedPlan = JSON.parse(storedPlan);
                if (Array.isArray(parsedPlan)) {
                    setPlan(parsedPlan);
                }
            }
            if (storedSaved) {
                const parsedSaved = JSON.parse(storedSaved);
                if (Array.isArray(parsedSaved)) {
                    setSaved(parsedSaved);
                }
            }
        } catch (error) {
            console.error("Failed to load FitLog data:", error);
        } finally {
            setIsHydrated(true);
        }
    }, []);
    useEffect(() => {
        if (!isHydrated) return;
        localStorage.setItem("fitlog-plan", JSON.stringify(plan));
        localStorage.setItem("fitlog-saved", JSON.stringify(saved));
    }, [plan, saved, isHydrated]);
    const addToPlan = (workout: Workout) => {
        const alreadyExists = plan.some(
            (item) => item.id === workout.id
        );
        if (alreadyExists) {
            toast.error("Workout already added to your plan!");
            return;
        }
        if (plan.length >= 5) {
            toast.error("You can add maximum 5 workouts!");
            return;
        }
        setPlan([
            ...plan,
            {
                ...workout,
                isDone: false
            }
        ]);
        toast.success("Workout added to your plan!");
    };
    const addToSaved = (workout: Workout) => {
        const alreadyExists = saved.some(
            (item) => item.id === workout.id
        );
        if (alreadyExists) {
            toast.error("Workout already saved!");
            return;
        }
        setSaved([...saved, workout]);
        toast.success("Workout saved successfully!");
    };
    const removeFromPlan = (id: number) => {
        setPlan(
            plan.filter((item) => item.id !== id)
        );
        toast.success("Workout removed from your plan!");
    };
    const removeFromSaved = (id: number) => {
        setSaved(
            saved.filter((item) => item.id !== id)
        );
        toast.success("Workout removed from saved!");
    };
    const markAsDone = (id: number) => {
        setPlan(
            plan.map((item) =>
                item.id === id
                    ? { ...item, isDone: true }
                    : item
            )
        );
        toast.success("Workout completed!");
    };
    return (
        <PlanContext.Provider
            value={{
                plan,
                saved,
                addToPlan,
                addToSaved,
                removeFromPlan,
                removeFromSaved,
                markAsDone
            }}
        >
            {children}
        </PlanContext.Provider>
    );
};
export const usePlan = () => {
    const context = useContext(PlanContext);
    if (!context) {
        throw new Error("usePlan must be used within PlanProvider");
    }
    return context;
};

export default PlanProvider;
