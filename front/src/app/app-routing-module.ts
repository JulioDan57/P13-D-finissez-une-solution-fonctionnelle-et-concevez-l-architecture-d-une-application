import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ChatUserComponent } from './pages/chat-user/chat-user.component';
import { ChatSupportComponent } from './pages/chat-support/chat-support.component';
import { LoginComponent } from './pages/login/login.component';
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: 'chat-user',
    component: ChatUserComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ROLE_USER'] }
  },  
  {
    path: 'chat-support',
    component: ChatSupportComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ROLE_SUPPORT'] }
  },  
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }


