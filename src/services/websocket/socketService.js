/**
 * WebSocket Service for Real-time Communication
 * Handles Socket.IO connection, authentication, and event management
 */

import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_WEBSOCKET_URL || 'https://apiconnect.voxprosolutions.com:8096';

class SocketService {
  constructor() {
    this.socket = null;
    this.connected = false;
    this.eventHandlers = {};
  }

  /**
   * Connect to WebSocket server with JWT authentication
   */
  connect() {
    if (this.socket && this.connected) {
      console.log('✅ Socket already connected');
      return this.socket;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      console.error('❌ No auth token found, cannot connect to WebSocket');
      return null;
    }

    console.log('🔌 Connecting to WebSocket server:', SOCKET_URL);

    this.socket = io(SOCKET_URL, {
      auth: {
        token
      },
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: Infinity,
      timeout: 20000
    });

    // Connection events
    this.socket.on('connect', () => {
      this.connected = true;
      console.log('✅ Connected to WebSocket server', this.socket.id);

      // Re-register all event handlers after reconnection
      Object.keys(this.eventHandlers).forEach(event => {
        if (this.eventHandlers[event]) {
          this.socket.on(event, this.eventHandlers[event]);
        }
      });
    });

    this.socket.on('disconnect', (reason) => {
      this.connected = false;
      console.log('❌ Disconnected from WebSocket:', reason);
    });

    this.socket.on('connect_error', (error) => {
      console.error('❌ WebSocket connection error:', error.message);
    });

    this.socket.on('reconnect', (attemptNumber) => {
      console.log(`✅ Reconnected after ${attemptNumber} attempts`);
    });

    this.socket.on('reconnect_attempt', (attemptNumber) => {
      console.log(`🔄 Reconnection attempt ${attemptNumber}...`);
    });

    this.socket.on('reconnect_error', (error) => {
      console.error('❌ Reconnection error:', error.message);
    });

    this.socket.on('reconnect_failed', () => {
      console.error('❌ Reconnection failed completely');
    });

    return this.socket;
  }

  /**
   * Disconnect from WebSocket server
   */
  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.connected = false;
      this.eventHandlers = {};
      console.log('🔌 Disconnected from WebSocket server');
    }
  }

  /**
   * Check if socket is connected
   */
  isConnected() {
    return this.connected && this.socket && this.socket.connected;
  }

  /**
   * Join a conversation room
   */
  joinConversation(phoneNumber) {
    if (this.isConnected()) {
      this.socket.emit('join_conversation', { phone_number: phoneNumber });
      console.log(`📂 Joined conversation room for: ${phoneNumber}`);
    }
  }

  /**
   * Leave a conversation room
   */
  leaveConversation(phoneNumber) {
    if (this.isConnected()) {
      this.socket.emit('leave_conversation', { phone_number: phoneNumber });
      console.log(`👋 Left conversation room for: ${phoneNumber}`);
    }
  }

  /**
   * Send typing indicator
   */
  sendTypingStart(phoneNumber) {
    if (this.isConnected()) {
      this.socket.emit('typing_start', { phone_number: phoneNumber });
    }
  }

  /**
   * Stop typing indicator
   */
  sendTypingStop(phoneNumber) {
    if (this.isConnected()) {
      this.socket.emit('typing_stop', { phone_number: phoneNumber });
    }
  }

  /**
   * Mark message as read
   */
  markMessageRead(messageId) {
    if (this.isConnected()) {
      this.socket.emit('message_read', { message_id: messageId });
    }
  }

  /**
   * Change agent status
   */
  changeStatus(status) {
    if (this.isConnected()) {
      this.socket.emit('change_status', { status });
      console.log(`🔄 Changed status to: ${status}`);
    }
  }

  /**
   * Acknowledge message received
   */
  acknowledgeMessage(messageId) {
    if (this.isConnected()) {
      this.socket.emit('message_received', { message_id: messageId });
    }
  }

  /**
   * Register event listener
   */
  on(event, handler) {
    this.eventHandlers[event] = handler;
    if (this.isConnected()) {
      this.socket.on(event, handler);
    }
  }

  /**
   * Unregister event listener
   */
  off(event, handler) {
    delete this.eventHandlers[event];
    if (this.isConnected()) {
      this.socket.off(event, handler);
    }
  }

  /**
   * Register one-time event listener
   */
  once(event, handler) {
    if (this.isConnected()) {
      this.socket.once(event, handler);
    }
  }

  /**
   * Emit custom event
   */
  emit(event, data) {
    if (this.isConnected()) {
      this.socket.emit(event, data);
    } else {
      console.warn(`⚠️ Cannot emit '${event}': Socket not connected`);
    }
  }
}

// Create singleton instance
const socketService = new SocketService();

export default socketService;
