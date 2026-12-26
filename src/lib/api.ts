export const getAllWorkouts = async () => {
    const res = await fetch(
        'https://api.abcz.workers.dev/api/fitlog'
    );
    return res.json();
}
export const getSingleWorkout = async (id: number) => {
    const res = await fetch(
        `https://api.abcz.workers.dev/api/fitlog/${id}`
    );
    return res.json();
}