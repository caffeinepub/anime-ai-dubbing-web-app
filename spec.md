# Protein Meal Planner

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Ingredient management: manual text entry + browsable checklist of common ingredients
- Dietary restriction filters: vegetarian, vegan, gluten-free, dairy-free, no pork, keto, halal
- Meal type tabs: Breakfast, Lunch, Dinner, Snacks
- High-protein meal recommendations based on selected/entered ingredients
- Each meal card shows: name, protein grams, calories, difficulty level, prep time
- Cooking guidance: step-by-step instructions per meal
- Saved meals / favorites list
- User ingredient list persisted in backend

### Modify
- N/A

### Remove
- N/A

## Implementation Plan
1. Backend: store user ingredient lists, dietary preferences, and saved/favorite meals
2. Backend: meal database with high-protein recipes including ingredients, steps, nutrition info, prep time, difficulty
3. Frontend: ingredient input screen (manual + checklist browse)
4. Frontend: dietary restriction filter toggles
5. Frontend: meal type tabs with protein meal cards
6. Frontend: meal detail view with step-by-step cooking guidance, nutrition info
7. Frontend: saved meals screen
