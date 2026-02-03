import { StateTracker } from './StateTracker.js';

declare const Hls: any;
declare const dashjs: any;

export class Player {
  private hls: any = null;
  private dash: any = null;
  private stateTracker: StateTracker;

  constructor(private video: HTMLVideoElement) {
    this.stateTracker = new StateTracker(video);
  }

  load(url: string): void {
    this.cleanup();

    if (url.endsWith('.mp4')) {
      this.video.src = url;
    } else if (url.endsWith('.m3u8')) {
      if (Hls.isSupported()) {
        this.hls = new Hls();
        this.hls.loadSource(url);
        this.hls.attachMedia(this.video);
      }
    } else if (url.endsWith('.mpd')) {
      this.dash = dashjs.MediaPlayer().create();
      this.dash.initialize(this.video, url, false);
    }

    this.tryAutoplay();
  }

  private tryAutoplay() {
    const p = this.video.play();
    if (p) {
      p.catch(() => {
        console.log('NO ERROR');
      });
    }
  }

  private cleanup() {
    this.video.pause();
    this.video.removeAttribute('src');
    this.video.load();

    if (this.hls) {
      this.hls.destroy();
      this.hls = null;
    }

    if (this.dash) {
      this.dash.reset();
      this.dash = null;
    }

    this.stateTracker.reset();
  }
}
