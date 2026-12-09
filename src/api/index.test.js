const request = require('supertest');
const app = require('./index');
const db = require('./db');

// Mock the database module
jest.mock('./db');

describe('GET /tasks/count', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return the count of tasks', async () => {
    // Mock the database query to return a count
    db.query.mockResolvedValue({
      rows: [{ count: '5' }]
    });

    const response = await request(app).get('/tasks/count');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ count: 5 });
    expect(db.query).toHaveBeenCalledWith('SELECT COUNT(*) FROM tasks');
  });

  it('should return zero when there are no tasks', async () => {
    // Mock the database query to return zero
    db.query.mockResolvedValue({
      rows: [{ count: '0' }]
    });

    const response = await request(app).get('/tasks/count');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ count: 0 });
  });
});
