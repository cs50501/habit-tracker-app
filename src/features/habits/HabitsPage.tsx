import { useState, type FormEvent } from "react";
import type { Habit, HabitFrequency } from "./types";
import { toLocalDateString } from "../tasks/dateUtils";


type HabitPageProps = {
    habits: Habit[];

    onAddHabit: (
        name: string,
        frequency: HabitFrequency,
        weeklyTarget: number,
        color: string
    ) => void;

    onToggleToday: (id: string) => void;
}


// Find Monday of the current week
function getWeekStart(date: Date): string {
    const monday = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
    );

    const daysSinceMonday = (monday.getDay() + 6) % 7;

    monday.setDate(
        monday.getDate() - daysSinceMonday
    );

    return toLocalDateString(monday);
}


export default function HabitsPage({
    habits,
    onAddHabit,
    onToggleToday,
}: HabitPageProps) {

    //Form State
    const [name, setName] = useState("");
    const [frequency, setFrequency] = useState<HabitFrequency>("daily");

    const [weeklyTarget, setWeeklyTarget] = useState(1);
    const [color, setColor] = useState("#9AA4F1");


    // Current date
    const today = toLocalDateString(new Date());

    // Monday of the current week
    const weekStart = getWeekStart(new Date());

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!name.trim()) return;

        onAddHabit(
            name.trim(),
            frequency,
            weeklyTarget,
            color
        );

        setName("");
    }

        return (
            <div className="card habits-page">
                <section className="habit-create-section">
                    <h3>Create a Habit</h3>

                    <form
                        className="habit-form"
                        onSubmit={handleSubmit}
                    >
                        <label>
                            Habit Name
                            <input
                                type="text"
                                value={name}
                                onChange={(event)=>setName(event.target.value)}
                                placeholder="e.g. Exercise"
                                required
                            />
                        </label>

                        <label>
                            Frequency
                            <select
                                value={frequency}
                                onChange={(event)=>setFrequency(event.target.value as HabitFrequency)}
                            >
                                <option value="daily">Daily</option>
                                <option value="weekly">Weekly</option>
                            </select>
                        </label>

                        {frequency === "weekly" && (
                            <label>
                                Times per Week
                                <select
                                    value={weeklyTarget}
                                    onChange={(event)=>setWeeklyTarget(Number(event.target.value))}
                                >
                                    {[1,2,3,4,5,6,7].map((number)=>(
                                        <option
                                            key={number}
                                            value={number}
                                        >
                                            {number}
                                        </option>
                                    ))}
                                </select>
                            </label>
                        )}

                        <label>
                            Color
                            <input
                                type="color"
                                value={color}
                                onChange={(event)=>setColor(event.target.value)}
                            />
                        </label>

                        <button
                            type="submit"
                            className="primary-button"
                        >
                            + Add Habit
                        </button>
                    </form>
                </section>

                <section>
                    <h3>My Habits</h3>

                    {habits.length === 0 && (
                        <p className="empty-state">
                            No habits yet. Create your first habit!
                        </p>
                    )}

                    {habits.map((habit)=>{
                        const doneToday = habit.completionDates.includes(today);

                        const weeklyCount = habit.completionDates.filter((date)=>date >= weekStart && date <= today).length;

                        const progress = habit.frequency === "daily" ? (doneToday ? 1 : 0) : weeklyCount;

                        const target = habit.frequency === "daily"? 1 : habit.weeklyTarget;

                        const percentage = Math.min(100, (progress / target) * 100);

                        return (
                            <div
                                key={habit.id}
                                className="habit-item"
                                style={{borderLeftColor: habit.color}}
                            >
                                <div className="habit-header">
                                    <div>
                                        <h4>{habit.name}</h4>

                                        <small>
                                            {habit.frequency === "daily" ? "Every day" : `${habit.weeklyTarget} times per week`}
                                        </small>
                                    </div>

                                    <button
                                        type="button"
                                        className="small-button"
                                        onClick={()=>onToggleToday(habit.id)}
                                    >
                                        {doneToday ? "Undo today" : "Mark done"}
                                    </button>
                                </div>

                                <div className="habit-progress-label">
                                    <span>Progress</span>
                                    <span>{progress} / {target}</span>
                                </div>

                                <div className="habit-progress-bar">
                                    <div
                                        className="habit-progress-fill"
                                        style={{
                                            width: `${percentage}%`,
                                            backgroundColor: habit.color
                                        }}
                                    />
                                </div>
                            </div>
                        );
                    })}
                </section>
            </div>
        );
    }