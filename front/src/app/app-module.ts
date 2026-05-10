import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ChatUserComponent } from './pages/chat-user/chat-user.component';
import { ChatSupportComponent } from './pages/chat-support/chat-support.component';
import { LoginComponent } from './pages/login/login.component';

@NgModule({
  declarations: [
    App,
    ChatUserComponent,
    ChatSupportComponent,
    LoginComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
