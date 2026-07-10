import { HealthStatus } from '../../../domain/entities/HealthStatus';

describe('The HealthStatus', () => {
  it('creates with healthy status', () => {
    const health = HealthStatus.create('healthy', true);

    expect(health.status).toBe('healthy');
    expect(health.connected).toBe(true);
  });

  // TODO: creates with unhealthy status
  // TODO: converts to primitives
});
