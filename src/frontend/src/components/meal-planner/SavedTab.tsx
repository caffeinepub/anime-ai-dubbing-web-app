import { Badge } from "@/components/ui/badge";
import { MEALS } from "@/data/meals";
import type { Meal } from "@/data/meals";
import { ChefHat, Clock, Heart } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { MealDetail } from "./MealDetail";

interface Props {
  savedMeals: string[];
  userIngredients: string[];
  onToggleSave: (id: string) => void;
}

const DIFFICULTY_STYLES = {
  easy: "bg-easy/10 text-easy border-easy/20",
  medium: "bg-medium/10 text-medium border-medium/20",
  hard: "bg-hard/10 text-hard border-hard/20",
};

export function SavedTab({ savedMeals, userIngredients, onToggleSave }: Props) {
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);
  const saved = MEALS.filter((m) => savedMeals.includes(m.id));

  if (selectedMeal) {
    return (
      <AnimatePresence mode="wait">
        <MealDetail
          key={selectedMeal.id}
          meal={selectedMeal}
          userIngredients={userIngredients}
          isSaved={true}
          onBack={() => setSelectedMeal(null)}
          onToggleSave={() => onToggleSave(selectedMeal.id)}
        />
      </AnimatePresence>
    );
  }

  if (saved.length === 0) {
    return (
      <div
        data-ocid="saved.empty_state"
        className="flex flex-col items-center justify-center py-20 gap-4"
      >
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
          <Heart className="w-7 h-7 text-muted-foreground" />
        </div>
        <div className="text-center">
          <p className="font-display font-700 text-base text-foreground">
            No saved meals yet
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Tap the heart on any meal to save it here
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 pb-6">
      <div>
        <h1 className="font-display font-800 text-xl text-foreground">
          Saved Meals
        </h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          {saved.length} meal{saved.length > 1 ? "s" : ""} saved
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {saved.map((meal, i) => (
          <motion.div
            key={meal.id}
            data-ocid={`saved.item.${i + 1}`}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25, delay: i * 0.05 }}
            onClick={() => setSelectedMeal(meal)}
            className="bg-white rounded-2xl shadow-card border border-border overflow-hidden cursor-pointer active:scale-[0.97] transition-transform"
          >
            <div
              className={`h-1 w-full ${
                meal.difficulty === "easy"
                  ? "bg-easy"
                  : meal.difficulty === "medium"
                    ? "bg-medium"
                    : "bg-hard"
              }`}
            />
            <div className="p-3">
              <span className="text-2xl block mb-2">{meal.emoji}</span>
              <h3 className="font-display font-700 text-xs text-foreground leading-snug line-clamp-2 mb-2">
                {meal.name}
              </h3>
              <div className="flex items-center justify-between">
                <span className="font-display font-800 text-base text-primary">
                  {meal.protein}g
                </span>
                <span className="text-[10px] text-muted-foreground">
                  protein
                </span>
              </div>
              <div className="flex items-center gap-1 mt-2">
                <Badge
                  variant="outline"
                  className={`text-[9px] px-1 py-0 border ${DIFFICULTY_STYLES[meal.difficulty]}`}
                >
                  {meal.difficulty}
                </Badge>
                <span className="text-[9px] text-muted-foreground flex items-center gap-0.5">
                  <Clock className="w-2.5 h-2.5" />
                  {meal.prepTime}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
