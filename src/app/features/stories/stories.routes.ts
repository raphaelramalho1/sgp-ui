import { Routes } from "@angular/router";
import path from "path";

export const routes: Routes = [
 {
  path: '',
  children: [
    {
      path: '',
      loadComponent: () => import('./stories-list/stories-list.component').then(m => m.StoriesListComponent)
    },
    {
      path: 'new',
      loadComponent: () => import('./story-form/story-form.component').then(m => m.StoryFormComponent)
    },
    {
      path: ':id',
      //loadComponent: () => import('./story-detail/story-detail.component').then(m => m.StoryDetailComponent)
    },
    {
      path: ':id/edit',
      loadComponent: () => import('./story-form/story-form.component').then(m => m.StoryFormComponent)
    }
  ]
 }
]