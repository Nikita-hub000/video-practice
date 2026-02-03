export class Buffering {
  private startTime: number | null = null;

  start() {
    if (this.startTime === null) {
      this.startTime = performance.now();
    }
  }

  stop(): number | null {
    if (this.startTime === null) return null;
    const duration = performance.now() - this.startTime;
    this.startTime = null;
    return duration;
  }
  reset() {
    this.startTime = null;
  }
}
