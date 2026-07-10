export class HealthStatus {
  private constructor(
    readonly status: string,
    readonly connected: boolean
  ) {}

  static create(status: string, connected: boolean): HealthStatus {
    return new HealthStatus(status, connected);
  }

  toPrimitives(): { status: string; connected: boolean } {
    return {
      status: this.status,
      connected: this.connected,
    };
  }
}
