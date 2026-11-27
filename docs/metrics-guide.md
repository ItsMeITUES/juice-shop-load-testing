# k6 / Docker metrics quick guide

- **http_req_duration**: request duration; report median (p50), p90, p95, p99 and max.
- **http_reqs**: total requests and requests/second (RPS).
- **http_req_failed**: proportion of requests k6 marks failed.
- **checks**: assertions such as HTTP status 200.
- **CPU % / MEM USAGE** (`docker stats`): container resource usage during the run. Capture observations over the same test window.

Use percentiles rather than only averages because a few slow responses can be hidden by the mean. Treat thresholds in this sample as demonstration criteria, not an SLA certified by the application owner.
