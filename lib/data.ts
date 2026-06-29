export interface RegionData {
  id: string;
  name: string;
  formQualityScore: number; // 0-100
  totalReps: number;
  totalSets: number;
  commonIssue: string;
  trend: 'up' | 'down' | 'stable';
  weeklyChange: number;
  color: string;
}

export interface ExerciseData {
  exercise: string;
  score: number;
  issue: string;
  reps: number;
  sets: number;
}

export const regions: RegionData[] = [
  {
    id: 'chest',
    name: 'Chest',
    formQualityScore: 78,
    totalReps: 240,
    totalSets: 12,
    commonIssue: 'Uneven press — right side higher',
    trend: 'up',
    weeklyChange: 5,
    color: '#3b82f6',
  },
  {
    id: 'back',
    name: 'Back',
    formQualityScore: 65,
    totalReps: 180,
    totalSets: 9,
    commonIssue: 'Rounded lumbar during deadlifts',
    trend: 'down',
    weeklyChange: -8,
    color: '#ef4444',
  },
  {
    id: 'legs',
    name: 'Legs',
    formQualityScore: 82,
    totalReps: 300,
    totalSets: 15,
    commonIssue: 'Squat depth 5cm above parallel',
    trend: 'up',
    weeklyChange: 12,
    color: '#22c55e',
  },
  {
    id: 'shoulders',
    name: 'Shoulders',
    formQualityScore: 71,
    totalReps: 160,
    totalSets: 8,
    commonIssue: 'Shrugging during overhead press',
    trend: 'stable',
    weeklyChange: 1,
    color: '#eab308',
  },
  {
    id: 'arms',
    name: 'Arms',
    formQualityScore: 88,
    totalReps: 200,
    totalSets: 10,
    commonIssue: 'Partial range of motion in curls',
    trend: 'up',
    weeklyChange: 3,
    color: '#a855f7',
  },
  {
    id: 'core',
    name: 'Core',
    formQualityScore: 74,
    totalReps: 120,
    totalSets: 6,
    commonIssue: 'Lower back arching in planks',
    trend: 'down',
    weeklyChange: -2,
    color: '#f97316',
  },
];

export const exerciseDetails: Record<string, ExerciseData[]> = {
  chest: [
    { exercise: 'Bench Press', score: 76, issue: 'Right shoulder drops', reps: 40, sets: 4 },
    { exercise: 'Incline DB Press', score: 80, issue: 'Slight elbow flare', reps: 30, sets: 3 },
    { exercise: 'Cable Flyes', score: 82, issue: 'Arching back', reps: 20, sets: 2 },
  ],
  back: [
    { exercise: 'Deadlift', score: 60, issue: 'Rounded lower back', reps: 15, sets: 3 },
    { exercise: 'Pull-up', score: 70, issue: 'Chin not clearing bar', reps: 25, sets: 5 },
    { exercise: 'Barbell Row', score: 65, issue: 'Jerky momentum', reps: 30, sets: 3 },
  ],
  legs: [
    { exercise: 'Barbell Squat', score: 80, issue: 'Depth 5cm high', reps: 35, sets: 5 },
    { exercise: 'Leg Press', score: 85, issue: 'Knees tracking inward', reps: 40, sets: 4 },
    { exercise: 'Romanian Deadlift', score: 78, issue: 'Knee hyperextension', reps: 20, sets: 3 },
  ],
  shoulders: [
    { exercise: 'Overhead Press', score: 68, issue: 'Shrugging at lockout', reps: 25, sets: 4 },
    { exercise: 'Lateral Raise', score: 75, issue: 'Using momentum', reps: 30, sets: 3 },
    { exercise: 'Face Pull', score: 72, issue: 'Too much weight', reps: 20, sets: 2 },
  ],
  arms: [
    { exercise: 'Barbell Curl', score: 85, issue: 'Partial ROM at top', reps: 35, sets: 4 },
    { exercise: 'Tricep Pushdown', score: 90, issue: 'Elbows flaring', reps: 30, sets: 3 },
    { exercise: 'Hammer Curl', score: 86, issue: 'Body sway', reps: 25, sets: 3 },
  ],
  core: [
    { exercise: 'Plank', score: 70, issue: 'Lower back arching', reps: 10, sets: 3 },
    { exercise: 'Hanging Leg Raise', score: 76, issue: 'Not full extension', reps: 15, sets: 2 },
    { exercise: 'Russian Twist', score: 78, issue: 'Heels touching', reps: 20, sets: 3 },
  ],
};

export const getColorForScore = (score: number): string => {
  if (score >= 80) return '#22c55e';
  if (score >= 70) return '#eab308';
  if (score >= 60) return '#f97316';
  return '#ef4444';
};
// fix later
// adjust
// works
