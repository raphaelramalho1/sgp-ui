import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        loadComponent: () => import('./projects-list/projects-list.component').then(m => m.ProjectsListComponent)
      },
      {
        path: 'new',
        loadComponent: () => import('./project-form/project-form.component').then(m => m.ProjectFormComponent)
      },
      {
        path: ':id',
        loadComponent: () => import('./project-detail/project-detail.component').then(m => m.ProjectDetailComponent)
      },
      {
        path: ':id/edit',
        loadComponent: () => import('./project-form/project-form.component').then(m => m.ProjectFormComponent)
      },
      {
        path: ':id/epics',
        loadChildren: () => import('../epics/epics.routes').then(m => m.routes)
      }
    ]
  }
];