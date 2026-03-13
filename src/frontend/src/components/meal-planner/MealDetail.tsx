import type { Meal } from "@/data/meals";
import { ArrowLeft, Check, ChefHat, Clock, Heart, X } from "lucide-react";
import { motion } from "motion/react";

interface Props {
  meal: Meal;
  userIngredients: string[];
  isSaved: boolean;
  onBack: () => void;
  onToggleSave: () => void;
}

const DIFFICULTY_STYLES = {
  easy: "bg-easy/10 text-easy border-easy/20",
  medium: "bg-medium/10 text-medium border-medium/20",
  hard: "bg-hard/10 text-hard border-hard/20",
};

const DIET_LABELS: Record<string, string> = {
  vegetarian: "Vegetarian",
  vegan: "Vegan",
  "gluten-free": "Gluten-Free",
  "dairy-free": "Dairy-Free",
  "no-pork": "No Pork",
  keto: "Keto",
  halal: "Halal",
};

export function MealDetail({
  meal,
  userIngredients,
  isSaved,
  onBack,
  onToggleSave,
}: Props) {
  const normalizedUser = userIngredients.map((i) => i.toLowerCase());
  const hasIngredient = (ing: string) =>
    normalizedUser.includes(ing.toLowerCase());
  const matchCount = meal.ingredients.filter((i) => hasIngredient(i)).length;

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col min-h-screen bg-background"
    >
      <header className="sticky top-0 z-10 bg-white/90 backdrop-blur-sm border-b border-border px-4 py-3 flex items-center justify-between">
        <button
          type="button"
          data-ocid="detail.button"
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm text-foreground font-600"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <button
          type="button"
          data-ocid="detail.toggle"
          onClick={onToggleSave}
          className="flex items-center gap-1.5 text-sm font-600 px-3 py-1.5 rounded-full border border-border hover:bg-muted/30 transition-colors"
        >
          <Heart
            className={`w-4 h-4 ${
              isSaved ? "fill-hard text-hard" : "text-muted-foreground"
            }`}
          />
          {isSaved ? "Saved" : "Save"}
        </button>
      </header>

      <main className="flex-1 px-4 py-5 space-y-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">{meal.emoji}</span>
            <div>
              <h1 className="font-display font-800 text-xl text-foreground leading-tight">
                {meal.name}
              </h1>
              <p className="text-xs text-muted-foreground capitalize">
                {meal.type}
              </p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {meal.description}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {meal.dietaryTags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 capitalize"
              >
                {DIET_LABELS[tag] ?? tag}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2">
          <div className="bg-primary/10 rounded-xl p-3 text-center">
            <p className="font-display font-800 text-lg text-primary">
              {meal.protein}g
            </p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
              Protein
            </p>
          </div>
          <div className="bg-accent/10 rounded-xl p-3 text-center">
            <p className="font-display font-800 text-lg text-accent">
              {meal.calories}
            </p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
              Calories
            </p>
          </div>
          <div
            className={`rounded-xl p-3 text-center border ${DIFFICULTY_STYLES[meal.difficulty]}`}
          >
            <ChefHat className="w-4 h-4 mx-auto mb-0.5" />
            <p className="text-[10px] uppercase tracking-wide capitalize font-600">
              {meal.difficulty}
            </p>
          </div>
          <div className="bg-muted/50 rounded-xl p-3 text-center">
            <Clock className="w-4 h-4 mx-auto mb-0.5 text-muted-foreground" />
            <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
              {meal.prepTime}
            </p>
          </div>
        </div>

        <section>
          <h2 className="font-display font-700 text-base text-foreground mb-3">
            Ingredients
            <span className="ml-2 text-xs font-body font-normal text-muted-foreground">
              {matchCount} of {meal.ingredients.length} you have
            </span>
          </h2>
          <div className="flex flex-col gap-2">
            {meal.ingredients.map((ing, i) => {
              const has = hasIngredient(ing);
              return (
                <div
                  key={ing}
                  data-ocid={`detail.item.${i + 1}`}
                  className={`flex items-center gap-3 p-3 rounded-xl border ${
                    has
                      ? "bg-primary/5 border-primary/20"
                      : "bg-muted/30 border-border"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                      has ? "bg-primary" : "bg-muted border border-border"
                    }`}
                  >
                    {has ? (
                      <Check className="w-3 h-3 text-white" />
                    ) : (
                      <X className="w-3 h-3 text-muted-foreground" />
                    )}
                  </div>
                  <span
                    className={`text-sm capitalize ${
                      has ? "text-foreground font-500" : "text-muted-foreground"
                    }`}
                  >
                    {ing}
                  </span>
                  {!has && (
                    <span className="ml-auto text-[10px] text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                      Need
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="pb-6">
          <h2 className="font-display font-700 text-base text-foreground mb-3">
            Cooking Instructions
          </h2>
          <div className="flex flex-col gap-3">
            {meal.steps.map((step, i) => (
              <motion.div
                key={step}
                data-ocid={`detail.row.${i + 1}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: i * 0.06 }}
                className="flex gap-3 bg-white rounded-xl p-4 border border-border shadow-xs"
              >
                <div className="w-6 h-6 shrink-0 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-display font-700">
                  {i + 1}
                </div>
                <p className="text-sm text-foreground leading-relaxed">
                  {step}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
    </motion.div>
  );
}
