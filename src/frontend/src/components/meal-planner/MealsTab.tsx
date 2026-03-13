import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MEALS } from "@/data/meals";
import type { DietaryTag, Meal, MealType } from "@/data/meals";
import { AnimatePresence } from "motion/react";
import { useState } from "react";
import { MealCard } from "./MealCard";
import { MealDetail } from "./MealDetail";

interface Props {
  userIngredients: string[];
  savedMeals: string[];
  onToggleSave: (id: string) => void;
  dietaryRestrictions: DietaryTag[];
}

const TABS: { label: string; value: MealType; emoji: string }[] = [
  { label: "Breakfast", value: "breakfast", emoji: "🌅" },
  { label: "Lunch", value: "lunch", emoji: "☀️" },
  { label: "Dinner", value: "dinner", emoji: "🌙" },
  { label: "Snacks", value: "snack", emoji: "⚡" },
];

export function MealsTab({
  userIngredients,
  savedMeals,
  onToggleSave,
  dietaryRestrictions,
}: Props) {
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);

  const filterMeals = (type: MealType) => {
    let meals = MEALS.filter((m) => m.type === type);
    if (dietaryRestrictions.length > 0) {
      meals = meals.filter((m) =>
        dietaryRestrictions.every((tag) => m.dietaryTags.includes(tag)),
      );
    }
    if (userIngredients.length > 0) {
      meals = [...meals].sort((a, b) => {
        const scoreA =
          a.ingredients.filter((i) =>
            userIngredients
              .map((u) => u.toLowerCase())
              .includes(i.toLowerCase()),
          ).length / a.ingredients.length;
        const scoreB =
          b.ingredients.filter((i) =>
            userIngredients
              .map((u) => u.toLowerCase())
              .includes(i.toLowerCase()),
          ).length / b.ingredients.length;
        return scoreB - scoreA;
      });
    }
    return meals;
  };

  if (selectedMeal) {
    return (
      <AnimatePresence mode="wait">
        <MealDetail
          key={selectedMeal.id}
          meal={selectedMeal}
          userIngredients={userIngredients}
          isSaved={savedMeals.includes(selectedMeal.id)}
          onBack={() => setSelectedMeal(null)}
          onToggleSave={() => onToggleSave(selectedMeal.id)}
        />
      </AnimatePresence>
    );
  }

  return (
    <div className="flex flex-col gap-4 pb-6">
      <div>
        <h1 className="font-display font-800 text-xl text-foreground">
          High-Protein Meals
        </h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          {userIngredients.length > 0
            ? `Sorted by your ${userIngredients.length} ingredient${
                userIngredients.length > 1 ? "s" : ""
              }`
            : "Add ingredients to see personalized matches"}
        </p>
      </div>
      <Tabs defaultValue="breakfast">
        <TabsList
          data-ocid="meals.tab"
          className="w-full grid grid-cols-4 bg-muted/50 p-1 h-auto"
        >
          {TABS.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              data-ocid="meals.tab"
              className="flex flex-col gap-0.5 py-2 text-[10px] data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-xs rounded-lg"
            >
              <span>{tab.emoji}</span>
              <span>{tab.label}</span>
            </TabsTrigger>
          ))}
        </TabsList>
        {TABS.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} className="mt-4">
            {(() => {
              const meals = filterMeals(tab.value);
              if (meals.length === 0) {
                return (
                  <div
                    data-ocid="meals.empty_state"
                    className="text-center py-10 text-muted-foreground"
                  >
                    <p className="text-3xl mb-2">🥗</p>
                    <p className="text-sm font-600">
                      No meals match your filters
                    </p>
                    <p className="text-xs mt-1">
                      Try adjusting dietary restrictions
                    </p>
                  </div>
                );
              }
              return (
                <div className="flex flex-col gap-3">
                  {meals.map((meal, i) => (
                    <MealCard
                      key={meal.id}
                      meal={meal}
                      userIngredients={userIngredients}
                      isSaved={savedMeals.includes(meal.id)}
                      onOpen={() => setSelectedMeal(meal)}
                      onToggleSave={(e) => {
                        e.stopPropagation();
                        onToggleSave(meal.id);
                      }}
                      index={i}
                    />
                  ))}
                </div>
              );
            })()}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
