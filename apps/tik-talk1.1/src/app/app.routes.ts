import { Routes } from '@angular/router';
import {
  ProfilePageComponent,
  SearchPageComponent,
  SettingsPageComponent
} from '@tt/profile';
import {LoginPageComponent} from '@tt/auth';
import {LayoutComponent} from '@tt/layout';
import {chatsRoutes} from '@tt/chats';
import {provideState} from '@ngrx/store';
import {provideEffects} from '@ngrx/effects';
import { FormsExperimentalComponent } from '../../../../libs/experemental/src/lib/experemental/forms-experemental/forms-experemental.component';
import { profileFeature } from '@tt/data-access';
import { ProfileEffects } from '@tt/data-access';
import { canActivateAuth } from '@tt/auth';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'profile/me', pathMatch: 'full' },
      { path: 'profile/:id', component: ProfilePageComponent },
      { path: 'settings', component: SettingsPageComponent },
      { path: 'experimental', component: FormsExperimentalComponent },
      {
        path: 'search',
        component: SearchPageComponent,
        providers: [
          provideState(profileFeature),
          provideEffects(ProfileEffects)
        ]
      },
      {
        path: 'chats',
        loadChildren: () => chatsRoutes,
      },
    ],
    canActivate: [canActivateAuth],
  },
  { path: 'login', component: LoginPageComponent },
];
