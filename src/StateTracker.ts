import { PlayerState } from './enum.js';
import { Buffering } from './Buffering.js';

export class StateTracker {
  private state: PlayerState = PlayerState.IDLE;
  private buffering = new Buffering();

  constructor(private video: HTMLVideoElement) {
    this.bindEvents();
  }

  private setState(state: PlayerState) {
    if (this.state === state) return;
    this.state = state;
    console.log(`STATE: ${state}`);
  }

  private bindEvents() {
    this.video.addEventListener('loadstart', () => {
      this.setState(PlayerState.LOADING);
    });

    this.video.addEventListener('canplay', () => {
      this.setState(PlayerState.READY);
    });

    this.video.addEventListener('play', () => {
      const duration = this.buffering.stop();
      if (duration !== null) {
        console.log(`BUFFERING: ${Math.round(duration)} ms`);
      }
      this.setState(PlayerState.PLAYING);
    });

    this.video.addEventListener('pause', () => {
      if (this.video.currentTime < this.video.duration) {
        this.setState(PlayerState.PAUSED);
      }
    });

    this.video.addEventListener('seeking', () => {
      this.setState(PlayerState.SEEKING);
    });

    this.video.addEventListener('seeked', () => {
      this.setState(PlayerState.PLAYING);
    });

    this.video.addEventListener('waiting', () => {
      this.buffering.start();
      this.setState(PlayerState.BUFFERING);
    });

    this.video.addEventListener('ended', () => {
      this.setState(PlayerState.ENDED);
    });
  }

  reset() {
    this.state = PlayerState.IDLE;
    this.buffering.reset();
    console.log(`STATE: ${PlayerState.IDLE}`);
  }
}
