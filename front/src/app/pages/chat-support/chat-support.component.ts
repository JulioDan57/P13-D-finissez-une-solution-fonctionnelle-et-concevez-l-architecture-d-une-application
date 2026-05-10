import { Component, OnInit, OnDestroy } from '@angular/core';
import { ChatService } from '../../services/chat.service';
import { ChatMessage } from '../../models/chat-message';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-chat-support',
  standalone: false,
  templateUrl: './chat-support.component.html',
  styleUrls: ['./chat-support.component.css'],
})
export class ChatSupportComponent implements OnInit, OnDestroy {

  messages: ChatMessage[] = [];

  content = '';

  users: string[] = [];
  currentUserEmail: string | null = null;

  token = localStorage.getItem('token')!;

  constructor(
    private chatService: ChatService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.chatService.connect(() => {

      this.chatService.subscribeToSupportMessages(
        (message) => {

          this.messages.push(message);

          // Ajout des users uniques uniquement
          if (
            message.sender &&
            message.roleType === 'ROLE_USER' &&
            !this.users.includes(message.sender)
          ) {
            this.users.push(message.sender);
          }

          this.scrollToBottom();
        }
      );
    });
  }


  // Sélection manuelle du user
  selectUser(email: string) {
    this.currentUserEmail = email;
  }

  send() {

    if (!this.content.trim()) {
      return;
    }

    if (!this.currentUserEmail) {
      alert("Aucun utilisateur sélectionné");
      return;
    }

    const messageContent = this.content;

    this.chatService.sendPrivateMessage(
      this.currentUserEmail,
      messageContent
    );

    // ajout local du message envoyé
    this.messages.push({
      content: messageContent,
      sender: 'Me',
      roleType: 'ROLE_SUPPORT'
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

