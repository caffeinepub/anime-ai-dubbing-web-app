import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { INGREDIENT_CATEGORIES } from "@/data/browseIngredients";
import type { DietaryTag } from "@/data/meals";
import { ChevronDown, ChevronUp, Plus, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { type KeyboardEvent, useState } from "react";

interface Props {
  ingredients: string[];
  onAdd: (item: string) => void;
  onRemove: (item: string) => void;
  dietaryRestrictions: DietaryTag[];
  onToggleDiet: (tag: DietaryTag) => void;
}

const DIETARY_OPTIONS: { label: string; tag: DietaryTag; emoji: string }[] = [
  { label: "Vegetarian", tag: "vegetarian", emoji: "🥦" },
  { label: "Vegan", tag: "vegan", emoji: "🌱" },
  { label: "Gluten-Free", tag: "gluten-free", emoji: "🌾" },
  { label: "Dairy-Free", tag: "dairy-free", emoji: "🥛" },
  { label: "No Pork", tag: "no-pork", emoji: "🚫" },
  { label: "Keto", tag: "keto", emoji: "⚡" },
  { label: "Halal", tag: "halal", emoji: "✅" },
];

export function IngredientsTab({
  ingredients,
  onAdd,
  onRemove,
  dietaryRestrictions,
  onToggleDiet,
}: Props) {
  const [inputValue, setInputValue] = useState("");
  const [expandedCategories, setExpandedCategories] = useState<string[]>([
    "Proteins",
  ]);
  const [search, setSearch] = useState("");

  const handleAdd = () => {
    const trimmed = inputValue.trim().toLowerCase();
    if (trimmed && !ingredients.includes(trimmed)) {
      onAdd(trimmed);
      setInputValue("");
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleAdd();
  };

  const toggleCategory = (name: string) => {
    setExpandedCategories((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name],
    );
  };

  const filteredCategories = INGREDIENT_CATEGORIES.map((cat) => ({
    ...cat,
    items: search
      ? cat.items.filter((i) => i.toLowerCase().includes(search.toLowerCase()))
      : cat.items,
  })).filter((cat) => cat.items.length > 0);

  return (
    <div className="flex flex-col gap-5 pb-6">
      {/* Manual add */}
      <section>
        <h2 className="font-display font-700 text-base text-foreground mb-2">
          Add Ingredient
        </h2>
        <div className="flex gap-2">
          <Input
            data-ocid="ingredient.input"
            placeholder="e.g. chicken breast, oats…"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-white border-border text-sm"
          />
          <Button
            type="button"
            data-ocid="ingredient.primary_button"
            onClick={handleAdd}
            size="sm"
            className="shrink-0 bg-primary text-primary-foreground hover:opacity-90"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* Current ingredient chips */}
      <section>
        <h2 className="font-display font-700 text-base text-foreground mb-2">
          Your Ingredients
          {ingredients.length > 0 && (
            <span className="ml-2 text-xs font-body font-normal bg-primary/10 text-primary px-2 py-0.5 rounded-full">
              {ingredients.length}
            </span>
          )}
        </h2>
        {ingredients.length === 0 ? (
          <div
            data-ocid="ingredient.empty_state"
            className="text-muted-foreground text-sm text-center py-4 border border-dashed border-border rounded-xl bg-muted/30"
          >
            No ingredients added yet — type one above or browse below.
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            <AnimatePresence>
              {ingredients.map((ing, i) => (
                <motion.div
                  key={ing}
                  data-ocid={`ingredient.item.${i + 1}`}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.15 }}
                  className="flex items-center gap-1 bg-primary/10 text-primary text-sm px-3 py-1 rounded-full border border-primary/20"
                >
                  <span className="capitalize">{ing}</span>
                  <button
                    type="button"
                    data-ocid={`ingredient.delete_button.${i + 1}`}
                    onClick={() => onRemove(ing)}
                    className="ml-0.5 hover:text-destructive transition-colors"
                    aria-label={`Remove ${ing}`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </section>

      {/* Dietary restrictions */}
      <section>
        <h2 className="font-display font-700 text-base text-foreground mb-3">
          Dietary Restrictions
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {DIETARY_OPTIONS.map(({ label, tag, emoji }) => (
            <div
              key={tag}
              className="flex items-center justify-between bg-white border border-border rounded-xl px-3 py-2.5"
            >
              <Label
                htmlFor={`diet-${tag}`}
                className="flex items-center gap-2 text-sm cursor-pointer"
              >
                <span>{emoji}</span>
                <span className="font-body">{label}</span>
              </Label>
              <Switch
                id={`diet-${tag}`}
                data-ocid="diet.switch"
                checked={dietaryRestrictions.includes(tag)}
                onCheckedChange={() => onToggleDiet(tag)}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Browse ingredients */}
      <section>
        <h2 className="font-display font-700 text-base text-foreground mb-2">
          Browse Ingredients
        </h2>
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            data-ocid="ingredient.search_input"
            placeholder="Search ingredients…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-white border-border text-sm"
          />
        </div>
        <div className="flex flex-col gap-2">
          {filteredCategories.map((cat) => (
            <div
              key={cat.name}
              className="border border-border rounded-xl overflow-hidden bg-white"
            >
              <button
                type="button"
                data-ocid="browse.toggle"
                onClick={() => toggleCategory(cat.name)}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/30 transition-colors"
              >
                <span className="font-display font-600 text-sm flex items-center gap-2">
                  <span>{cat.emoji}</span>
                  <span>{cat.name}</span>
                </span>
                {expandedCategories.includes(cat.name) ? (
                  <ChevronUp className="w-4 h-4 text-muted-foreground" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                )}
              </button>
              <AnimatePresence>
                {expandedCategories.includes(cat.name) && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-3 flex flex-wrap gap-2 border-t border-border pt-3">
                      {cat.items.map((item) => {
                        const isChecked = ingredients.includes(item);
                        return (
                          <button
                            type="button"
                            key={item}
                            data-ocid="ingredient.toggle"
                            onClick={() =>
                              isChecked ? onRemove(item) : onAdd(item)
                            }
                            className={`text-xs px-3 py-1.5 rounded-full border transition-all capitalize ${
                              isChecked
                                ? "bg-primary text-primary-foreground border-primary"
                                : "bg-muted/30 text-foreground border-border hover:border-primary/40"
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
