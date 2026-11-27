import http from 'k6/http';
import { check, sleep } from 'k6';
import { BASE_URL, MAX_VUS, DURATION } from './config.js';

// Local-only, conservative read-only exercise. No account creation or basket writes.
const searchTerms = ['apple', 'banana', 'orange', 'juice'];

export const options = {
  stages: [
    { duration: '15s', target: Math.min(2, MAX_VUS) },
    { duration: DURATION, target: MAX_VUS },
    { duration: '15s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1000'],
  },
};

export default function () {
  // Browse catalog (read-only)
  const browse = http.get(`${BASE_URL}/rest/products/search?q=`, {
    tags: { transaction: 'browse' },
  });
  check(browse, {
    'browse status is 200': (r) => r.status === 200,
    'browse response is JSON': (r) => (r.headers['Content-Type'] || '').includes('application/json'),
  });

  sleep(1);

  // Search (read-only)
  const term = searchTerms[Math.floor(Math.random() * searchTerms.length)];
  const search = http.get(`${BASE_URL}/rest/products/search?q=${encodeURIComponent(term)}`, {
    tags: { transaction: 'search' },
  });
  check(search, { 'search status is 200': (r) => r.status === 200 });
  sleep(1);
}
