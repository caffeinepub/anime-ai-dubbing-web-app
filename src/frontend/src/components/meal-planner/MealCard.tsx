import { Badge } from "@/components/ui/badge";
import type { Meal } from "@/data/meals";
import { Clock, Heart } from "lucide-react";
import { motion } from "motion/react";

interface Props {
  meal: Meal;
  userIngredients: string[];
  isSaved: boolean;
  onOpen: () => void;
  onToggleSave: (e: React.MouseEvent) => void;
  index: number;
}

const DIFFICULTY_STYLES = {
  easy: "bg-easy/10 text-easy border-easy/20",
  medium: "bg-medium/10 text-medium border-medium/20",
  hard: "bg-hard/10 text-hard border-hard/20",
};

const DIFFICULTY_LABELS = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
};

export function MealCard({
  meal,
  userIngredients,
  isSaved,
  onOpen,
  onToggleSave,
  index,
}: Props) {
  const matchCount = meal.ingredients.filter((i) =>
    userIngredients.map((u) => u.toLowerCase()).includes(i.toLowerCase()),
  ).length;
  const totalCount = meal.ingredients.length;
  const matchPercent = Math.round((matchCount / totalCount) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      data-ocid={`meal.item.${index + 1}`}
      onClick={onOpen}
      className="bg-white rounded-2xl shadow-card border border-border overflow-hidden cursor-pointer active:scale-[0.98] transition-transform"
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
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{meal.emoji}</span>
            <div>
              <h3 className="font-display font-700 text-sm text-foreground leading-snug">
                {meal.name}
              </h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Badge
                  variant="outline"
                  className={`text-[10px] px-1.5 py-0 border ${DIFFICULTY_STYLES[meal.difficulty]}`}
                >
                  {DIFFICULTY_LABELS[meal.difficulty]}
                </Badge>
                <span className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                  <Clock className="w-2.5 h-2.5" />
                  {meal.prepTime}
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            data-ocid={`meal.toggle.${index + 1}`}
            onClick={onToggleSave}
            className="shrink-0 p-1.5 rounded-full hover:bg-muted/50 transition-colors"
            aria-label={isSaved ? "Unsave meal" : "Save meal"}
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isSaved ? "fill-hard text-hard" : "text-muted-foreground"
              }`}
            />
          </button>
        </div>

        <p className="text-xs text-muted-foreground mt-2 line-clamp-2 leading-relaxed">
          {meal.description}
        </p>

        <div className="flex items-center gap-4 mt-3">
          <div className="flex flex-col">
            <span className="font-display font-800 text-lg text-primary leading-none">
              {meal.protein}g
            </span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-wide">
              Protein
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-700 text-lg text-accent leading-none">
              {meal.calories}
            </span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-wide">
              Calories
            </span>
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-muted-foreground">
                {matchCount}/{totalCount} ingredients
              </span>
              <span className="text-[10px] font-700 text-primary">
                {matchPercent}%
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${matchPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
