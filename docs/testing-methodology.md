# Testing methodology (student project)

## Scope
Run the sample only against a locally hosted OWASP Juice Shop instance. The included script performs read-only catalog/search requests and has a hard cap of 10 VUs. It intentionally does not create users, modify baskets, submit orders, or target remote services.

## Procedure
1. Start Juice Shop with Docker Compose.
2. Confirm `http://localhost:3000` opens.
3. Run the Postman smoke collection to verify endpoints and HTTP 200 responses.
4. Run the k6 script using the PowerShell wrapper at 1–5 VUs first; increase only within the script's maximum of 10 if the local machine remains stable.
5. In a second terminal, run Docker Stats and record CPU and memory observations.
6. Save the k6 output and document machine specs, test duration, VUs, errors, latency percentiles and RPS. Do not present example values as measured results.

## Repeatability
Keep target URL, VU cap, run duration, and environment consistent between runs. Restart the container between runs if needed. Do not test public/production endpoints or systems without explicit permission.
