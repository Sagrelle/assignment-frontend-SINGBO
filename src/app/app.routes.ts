import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { Assignments } from './assignments/assignments';
import { AuthGuard } from './guards/auth-guard';
import { AddAssignment } from './assignments/add-assignment/add-assignment';
import { AssignmentDetail } from './assignments/assignment-detail/assignment-detail';
import { EditAssignment } from './assignments/edit-assignment/edit-assignment';
import { RegisterComponent } from './components/register/register';
import { LayoutComponent } from './layout/layout';
import { Profile } from './profile/profile';

export const routes: Routes = [

  // 🔓 PUBLIC
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // 🔒 PROTECTED
  {
    path: '',
    component: LayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'home', component: Assignments },
      { path: 'add', component: AddAssignment },
      { path: 'assignments/:id', component: AssignmentDetail },
      { path: 'assignments/:id/edit', component: EditAssignment },
      { path: 'profile', component: Profile }
    ]
  }
  
];