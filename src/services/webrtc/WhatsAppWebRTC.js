/**
 * WhatsApp Business Calling WebRTC Service
 *
 * Handles WebRTC setup for WhatsApp Cloud API voice calling
 * Supports SDP offer/answer exchange with Meta's WhatsApp Business API
 */

class WhatsAppWebRTCService {
  constructor() {
    this.peerConnection = null;
    this.localStream = null;
    this.remoteStream = null;
    this.callId = null;

    // STUN servers for NAT traversal
    this.iceServers = [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' },
    ];
  }

  /**
   * Initialize WebRTC peer connection
   */
  async initializePeerConnection() {
    try {
      this.peerConnection = new RTCPeerConnection({
        iceServers: this.iceServers,
      });

      // Handle ICE candidates
      this.peerConnection.onicecandidate = (event) => {
        if (event.candidate) {
          console.log('🧊 ICE Candidate:', event.candidate);
        }
      };

      // Handle remote track
      this.peerConnection.ontrack = (event) => {
        console.log('🎵 Remote track received:', event.streams[0]);
        this.remoteStream = event.streams[0];
        this.playRemoteAudio(event.streams[0]);
      };

      // Handle connection state changes
      this.peerConnection.onconnectionstatechange = () => {
        console.log('🔗 Connection state:', this.peerConnection.connectionState);
      };

      console.log('✅ WebRTC Peer Connection initialized');
      return this.peerConnection;

    } catch (error) {
      console.error('❌ Failed to initialize peer connection:', error);
      throw new Error('Failed to initialize WebRTC connection');
    }
  }

  /**
   * Get user media (microphone access)
   */
  async getUserMedia() {
    try {
      this.localStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
        video: false,
      });

      console.log('🎤 Microphone access granted');
      return this.localStream;

    } catch (error) {
      console.error('❌ Microphone access denied:', error);
      throw new Error('Microphone access required for voice calling');
    }
  }

  /**
   * Create SDP offer for initiating call
   */
  async createOffer() {
    try {
      if (!this.peerConnection) {
        await this.initializePeerConnection();
      }

      // Get microphone access
      if (!this.localStream) {
        await this.getUserMedia();
      }

      // Add local audio track to peer connection
      this.localStream.getTracks().forEach((track) => {
        this.peerConnection.addTrack(track, this.localStream);
      });

      // Create SDP offer
      const offer = await this.peerConnection.createOffer({
        offerToReceiveAudio: true,
      });

      // Set local description
      await this.peerConnection.setLocalDescription(offer);

      console.log('📝 SDP Offer created:', offer.sdp);

      return {
        sdp_type: 'offer',
        sdp: offer.sdp,
      };

    } catch (error) {
      console.error('❌ Failed to create SDP offer:', error);
      throw new Error('Failed to create call offer');
    }
  }

  /**
   * Handle SDP answer from Meta WhatsApp API
   */
  async handleAnswer(answerSdp) {
    try {
      if (!this.peerConnection) {
        throw new Error('Peer connection not initialized');
      }

      const answer = new RTCSessionDescription({
        type: 'answer',
        sdp: answerSdp,
      });

      await this.peerConnection.setRemoteDescription(answer);
      console.log('✅ SDP Answer set successfully');

    } catch (error) {
      console.error('❌ Failed to handle SDP answer:', error);
      throw new Error('Failed to establish call connection');
    }
  }

  /**
   * Play remote audio stream
   */
  playRemoteAudio(stream) {
    try {
      const audioElement = document.createElement('audio');
      audioElement.srcObject = stream;
      audioElement.autoplay = true;
      audioElement.controls = false;

      // Add to DOM (hidden)
      audioElement.style.display = 'none';
      audioElement.id = 'whatsapp-call-audio';
      document.body.appendChild(audioElement);

      console.log('🔊 Remote audio playing');

    } catch (error) {
      console.error('❌ Failed to play remote audio:', error);
    }
  }

  /**
   * End call and cleanup
   */
  async endCall() {
    try {
      // Stop local stream tracks
      if (this.localStream) {
        this.localStream.getTracks().forEach((track) => track.stop());
        this.localStream = null;
      }

      // Close peer connection
      if (this.peerConnection) {
        this.peerConnection.close();
        this.peerConnection = null;
      }

      // Remove remote audio element
      const audioElement = document.getElementById('whatsapp-call-audio');
      if (audioElement) {
        audioElement.remove();
      }

      this.remoteStream = null;
      this.callId = null;

      console.log('✅ Call ended and cleaned up');

    } catch (error) {
      console.error('❌ Error during cleanup:', error);
    }
  }

  /**
   * Check browser WebRTC support (instance method)
   */
  isSupported() {
    return !!(
      navigator.mediaDevices &&
      navigator.mediaDevices.getUserMedia &&
      window.RTCPeerConnection
    );
  }

  /**
   * Check browser WebRTC support (static method)
   */
  static isSupported() {
    return !!(
      navigator.mediaDevices &&
      navigator.mediaDevices.getUserMedia &&
      window.RTCPeerConnection
    );
  }
}

// Export singleton instance
const whatsAppWebRTC = new WhatsAppWebRTCService();
export default whatsAppWebRTC;
