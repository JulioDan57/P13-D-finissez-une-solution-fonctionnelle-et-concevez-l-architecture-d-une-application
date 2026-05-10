import { Injectable } from '@angular/core';
import { Client, IMessage } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

import { ChatMessage } from '../models/chat-message';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class ChatService {

  private stompClient!: Client;

  constructor(
    private authService: AuthService
  ) {}

  connect(
    onConnected: () => void
  ): void {

    const token = this.authService.getToken();

    if (!token) {
      console.error('No JWT token found');
      return;
    }

    this.stompClient = new Client({

      webSocketFactory: () =>
        new SockJS('http://localhost:8080/chat'),

      connectHeaders: {
        Authorization: `Bearer ${token}`
      },

      debug: (str) => {
        console.log('[STOMP]', str);
      },

      reconnectDelay: 5000,
    });

    this.stompClient.onConnect = () => {

      console.log('STOMP CONNECTED');

      onConnected();
    };

    this.stompClient.onStompError = (frame) => {

      console.error(
        'Broker reported error:',
        frame.headers['message']
      );

      console.error(
        'Additional details:',
        frame.body
      );
    };

    this.stompClient.onWebSocketError = (error) => {

      console.error(
        'WebSocket error:',
        error
      );
    };

    this.stompClient.activate();
  }

  subscribeToUserMessages(
    callback: (message: ChatMessage) => void
  ): void {

    const email = this.authService.getEmail();

    if (!email) {
      console.error('No user email found in JWT');
      return;
    }

    if (!this.stompClient?.connected) {
      console.error('STOMP client not connected');
      return;
    }

    this.stompClient.subscribe(

      `/topic/user/${email}`,

      (msg: IMessage) => {

        const parsedMessage: ChatMessage =
          JSON.parse(msg.body);

        callback(parsedMessage);
      }
    );
  }

  subscribeToSupportMessages(
    callback: (message: ChatMessage) => void
  ): void {

    if (!this.stompClient?.connected) {
      console.error('STOMP client not connected');
      return;
    }

    this.stompClient.subscribe(

      '/topic/support',

      (msg: IMessage) => {

        const parsedMessage: ChatMessage =
          JSON.parse(msg.body);

        callback(parsedMessage);
      }
    );
  }

  sendToSupport(
    content: string
  ): void {

    if (!content.trim()) {
      return;
    }

    if (!this.stompClient?.connected) {
      console.error('STOMP client not connected');
      return;
    }

    this.stompClient.publish({

      destination: '/app/chat.support',

      body: JSON.stringify({
        content
      })
    });
  }

  sendPrivateMessage(
    targetEmail: string,
    content: string
  ): void {

    if (
      !targetEmail.trim()
      || !content.trim()
    ) {
      return;
    }

    if (!this.stompClient?.connected) {
      console.error('STOMP client not connected');
      return;
    }

    this.stompClient.publish({

      destination:
        `/app/chat.private/${encodeURIComponent(targetEmail)}`,

      body: JSON.stringify({
        content
      })
    });
  }

  disconnect(): void {

    if (this.stompClient?.active) {

      this.stompClient.deactivate();

      console.log('STOMP DISCONNECTED');
    }
  }

    private getToken(): string {
    return localStorage.getItem('token') || '';
  }
}