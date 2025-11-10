import { Routes } from "@angular/router";

export const routes: Routes = [
    {
        path: '',
        children: [
            {
                path: '',
                loadComponent: () => import('./epics-list/epics-list.component').then(m => m.EpicsListComponent)
            },
            {
                path: 'new',
                loadComponent: () => import('./epic-form/epic-form.component').then(m => m.EpicFormComponent)
            },
            {
                path: ':id',
                //loadComponent: () => import('./epic-detail/epic-detail.component').then(m => m.EpicDetailComponent)
            },
            {
                path: ':id/edit',
                loadComponent: () => import('./epic-form/epic-form.component').then(m => m.EpicFormComponent)
            }
        ]
    }
]