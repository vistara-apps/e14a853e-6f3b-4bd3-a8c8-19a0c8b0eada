import { io, Socket } from 'socket.io-client';

class WebSocketManager {
  private socket: Socket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;

  connect(url: string = '/api/socket') {
    if (this.socket?.connected) {
      return this.socket;
    }

    this.socket = io(url, {
      transports: ['websocket', 'polling'],
      timeout: 20000,
    });

    this.socket.on('connect', () => {
      console.log('Connected to WebSocket server');
      this.reconnectAttempts = 0;
    });

    this.socket.on('disconnect', (reason) => {
      console.log('Disconnected from WebSocket server:', reason);
      if (reason === 'io server disconnect') {
        // Server disconnected, try to reconnect
        this.attemptReconnect();
      }
    });

    this.socket.on('connect_error', (error) => {
      console.error('WebSocket connection error:', error);
      this.attemptReconnect();
    });

    return this.socket;
  }

  private attemptReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      setTimeout(() => {
        console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
        this.socket?.connect();
      }, this.reconnectDelay * this.reconnectAttempts);
    } else {
      console.error('Max reconnection attempts reached');
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  // Event room management
  joinEventRoom(eventId: string) {
    if (this.socket) {
      this.socket.emit('join_event_room', { eventId });
    }
  }

  leaveEventRoom(eventId: string) {
    if (this.socket) {
      this.socket.emit('leave_event_room', { eventId });
    }
  }

  // Message handling
  sendMessage(eventId: string, message: string, userId: string) {
    if (this.socket) {
      this.socket.emit('send_message', {
        eventId,
        message,
        userId,
        timestamp: new Date().toISOString(),
      });
    }
  }

  // Event listeners
  onMessage(callback: (data: any) => void) {
    if (this.socket) {
      this.socket.on('new_message', callback);
    }
  }

  onUserJoined(callback: (data: any) => void) {
    if (this.socket) {
      this.socket.on('user_joined', callback);
    }
  }

  onUserLeft(callback: (data: any) => void) {
    if (this.socket) {
      this.socket.on('user_left', callback);
    }
  }

  // Remove listeners
  offMessage() {
    if (this.socket) {
      this.socket.off('new_message');
    }
  }

  offUserJoined() {
    if (this.socket) {
      this.socket.off('user_joined');
    }
  }

  offUserLeft() {
    if (this.socket) {
      this.socket.off('user_left');
    }
  }

  // Utility methods
  isConnected(): boolean {
    return this.socket?.connected ?? false;
  }

  getSocket(): Socket | null {
    return this.socket;
  }
}

// Export singleton instance
export const websocketManager = new WebSocketManager();

