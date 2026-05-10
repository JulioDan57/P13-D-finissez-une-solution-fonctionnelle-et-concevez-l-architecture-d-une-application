import { Component, OnInit, OnDestroy } from '@angular/core';
import { ChatService } from '../../services/chat.service';
import { ChatMessage } from '../../models/chat-message';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-chat-user',
  standalone: false,
  templateUrl: './chat-user.component.html',
  styleUrls: ['./chat-user.component.css'],
})
export class ChatUserComponent implements OnInit, OnDestroy {

  messages: ChatMessage[] = [];

  content = '';

  token = localStorage.getItem('token')!;
 
  constructor(
    private chatService: ChatService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.chatService.connect(() => {

      this.chatService.subscribeToUserMessages(
        (message) => {

          this.messages.push(message);
          this.scrollToBottom();
        }
      );
    });    
  }


  send() {

    if (!this.content.trim()) {
      return;
    }

    const messageContent = this.content;

    this.chatService.sendToSupport(messageContent);

    // ajout local du message envoyé
    this.messages.push({
      content: messageContent,
      sender: 'Me',
      roleType: 'ROLE_USER'
    });

    this.content = '';

    this.scrollToBottom();
  }  

  logout(): void {

    this.chatService.disconnect();

    this.authService.logout();

    this.router.navigate(['/login']);
  }

  private scrollToBottom(): void {
    setTimeout(() => {
      const element = document.getElementById('messages');

      if (element) {
        element.scrollTop = element.scrollHeight;
      }
    }, 50);
  }  

  ngOnDestroy(): void {
    this.chatService.disconnect();
  }  
}