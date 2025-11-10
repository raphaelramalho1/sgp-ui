import { Routes } from "@angular/router";

export const routes: Routes = [
    {
        path:'',
        children: [
            {
                path: '',
                loadComponent: () => import('./board/board.component').then( m=> m.BoardComponent)
            },
            {
                path: 'new',
                loadComponent: () => import('./board/board.component').then( m=> m.BoardComponent)
            }
        ]
    }
]