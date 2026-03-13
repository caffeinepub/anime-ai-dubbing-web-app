import { IngredientsTab } from "@/components/meal-planner/IngredientsTab";
import { MealsTab } from "@/components/meal-planner/MealsTab";
import { SavedTab } from "@/components/meal-planner/SavedTab";
import { Toaster } from "@/components/ui/sonner";
import type { DietaryTag } from "@/data/meals";
import { Heart, ShoppingBasket, Utensils } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Tab = "ingredients" | "meals" | "saved";

const TABS: { id: Tab; label: string; Icon: typeof Utensils }[] = [
  { id: "ingredients", label: "Ingredients", Icon: ShoppingBasket },
  { id: "meals", label: "Meals", Icon: Utensils },
  { id: "saved", label: "Saved", Icon: Heart },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("meals");
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [savedMeals, setSavedMeals] = useState<string[]>([]);
  const [dietaryRestrictions, setDietaryRestrictions] = useState<DietaryTag[]>(
    [],
  );

  const addIngredient = (item: string) => {
    setIngredients((prev) => (prev.includes(item) ? prev : [...prev, item]));
  };

  const removeIngredient = (item: string) => {
    setIngredients((prev) => prev.filter((i) => i !== item));
  };

  const toggleSave = (id: string) => {
    setSavedMeals((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    );
  };

  const toggleDiet = (tag: DietaryTag) => {
    setDietaryRestrictions((prev) =>
      prev.includes(tag) ? prev.filter((d) => d !== tag) : [...prev, tag],
    );
  };

  return (
    <div className="min-h-screen bg-background flex justify-center">
      <div className="w-full max-w-[430px] flex flex-col min-h-screen relative">
        {/* App Header */}
        <header className="bg-white border-b border-border px-4 sticky top-0 z-20 shadow-xs">
          <div className="flex items-center gap-3 py-4">
            <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
              <span className="text-lg">💪</span>
            </div>
            <div>
              <h1 className="font-display font-800 text-base text-foreground leading-none">
                ProteinPlan
              </h1>
              <p className="text-[10px] text-muted-foreground">
                High-protein meal planner
              </p>
            </div>
            {ingredients.length > 0 && (
              <div className="ml-auto">
                <span className="text-xs bg-primary/10 text-primary font-600 px-2.5 py-1 rounded-full">
                  {ingredients.length} ingredient
                  {ingredients.length > 1 ? "s" : ""}
                </span>
              </div>
            )}
          </div>
        </header>

        {/* Tab content */}
        <main className="flex-1 overflow-y-auto px-4 pt-4">
          <AnimatePresence mode="wait">
            {activeTab === "ingredients" && (
              <motion.div
                key="ingredients"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <IngredientsTab
                  ingredients={ingredients}
                  onAdd={addIngredient}
                  onRemove={removeIngredient}
                  dietaryRestrictions={dietaryRestrictions}
                  onToggleDiet={toggleDiet}
                />
              </motion.div>
            )}
            {activeTab === "meals" && (
              <motion.div
                key="meals"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <MealsTab
                  userIngredients={ingredients}
                  savedMeals={savedMeals}
                  onToggleSave={toggleSave}
                  dietaryRestrictions={dietaryRestrictions}
                />
              </motion.div>
            )}
            {activeTab === "saved" && (
              <motion.div
                key="saved"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <SavedTab
                  savedMeals={savedMeals}
                  userIngredients={ingredients}
                  onToggleSave={toggleSave}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Bottom nav */}
        <nav className="sticky bottom-0 z-20 bg-white/95 backdrop-blur-sm border-t border-border">
          <div className="grid grid-cols-3">
            {TABS.map(({ id, label, Icon }) => (
              <button
                type="button"
                key={id}
                data-ocid="nav.tab"
                onClick={() => setActiveTab(id)}
                className={`flex flex-col items-center gap-1 py-3 transition-colors ${
                  activeTab === id
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <div className="relative">
                  <Icon
                    className={`w-5 h-5 transition-all ${
                      activeTab === id ? "scale-110" : ""
                    }`}
                    fill={
                      activeTab === id && id === "saved"
                        ? "currentColor"
                        : "none"
                    }
                  />
                  {id === "saved" && savedMeals.length > 0 && (
                    <span className="absolute -top-1 -right-1.5 w-3.5 h-3.5 bg-hard text-white text-[8px] rounded-full flex items-center justify-center font-700">
                      {savedMeals.length}
                    </span>
                  )}
                  {id === "ingredients" && ingredients.length > 0 && (
                    <span className="absolute -top-1 -right-1.5 w-3.5 h-3.5 bg-primary text-white text-[8px] rounded-full flex items-center justify-center font-700">
                      {ingredients.length > 9 ? "9+" : ingredients.length}
                    </span>
                  )}
                </div>
                <span
                  className={`text-[10px] font-600 ${
                    activeTab === id ? "text-primary" : ""
                  }`}
                >
                  {label}
                </span>
              </button>
            ))}
          </div>
        </nav>

        {/* Footer */}
        <footer className="bg-white border-t border-border px-4 py-2 text-center">
          <p className="text-[10px] text-muted-foreground">
            © {new Date().getFullYear()}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
      <Toaster />
    </div>
  );
}
