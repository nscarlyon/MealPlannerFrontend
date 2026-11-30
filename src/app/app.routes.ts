import { Routes } from '@angular/router';
import { mealsResolver } from './resolvers/MealsResolver';
import { unsavedChangesGuard } from './guards/unsaved-changes.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/meal-plan',
    pathMatch: 'full',
  },
  {
    path: 'meal-plan',
    loadComponent: () =>
      import('./features/monthly-meal-plan/monthly-meal-plan').then((m) => m.MonthlyMealPlan),
  },
  {
    path: 'create-meal-plan',
    loadComponent: () =>
      import('./features/weekly-meal-plan/create-weekly-meal-plan/create-weekly-meal-plan').then(
        (m) => m.CreateWeeklyMealPlan,
      ),
    canDeactivate: [unsavedChangesGuard],
  },
  {
    path: 'meals',
    loadComponent: () => import('./features/meal-list/meal-list').then((m) => m.MealList),
  },
  {
    path: 'meals/add',
    loadComponent: () => import('./features/create-meal/create-meal').then((m) => m.CreateMeal),
  },
  {
    path: 'meals/:id',
    loadComponent: () => import('./features/view-meal/view-meal').then((m) => m.ViewMeal),
    resolve: {
      meal: mealsResolver,
    },
  },
  {
    path: 'edit-meal/:id',
    loadComponent: () => import('./features/create-meal/create-meal').then((m) => m.CreateMeal),
  },
  {
    path: 'shopping-list',
    loadComponent: () =>
      import('./features/view-shopping-list/view-shopping-list').then((m) => m.ViewShoppingList),
  },
];
