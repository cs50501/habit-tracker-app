export type HabitFrequency = "daily" | "weekly";

export type Habit = {
    id: string;
    name: string;
    frequency: HabitFrequency;
    weeklyTarget: number;
    color: string;
    completionDates: string[];
};