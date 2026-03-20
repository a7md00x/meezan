const KAFFARAH_PERSONS = { oath: 10, zihar: 60, fast: 60 };

export function calculateSadaqah(inputs: {
  kaffarahType: 'oath' | 'zihar' | 'fast';
  dailyMealCost: number;
  mealsPerDay: 2;
  missedFasts: number;
  fidyaPerFast: number;
  monthlyIncome: number;
  charityGoalPct: number;
}) {
  const kaffarahPersons = KAFFARAH_PERSONS[inputs.kaffarahType];
  const kaffarahAmount  = kaffarahPersons * inputs.dailyMealCost * inputs.mealsPerDay;
  const fidyaAmount     = inputs.missedFasts * inputs.fidyaPerFast;
  const monthlyGoal     = inputs.monthlyIncome * (inputs.charityGoalPct / 100);
  const annualGoal      = monthlyGoal * 12;
  return { kaffarahAmount, fidyaAmount, monthlyGoal, annualGoal, kaffarahPersons };
}
