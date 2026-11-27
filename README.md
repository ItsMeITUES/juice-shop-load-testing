# OWASP Juice Shop - Local Load Testing Starter

A small, reproducible student toolkit using **Grafana k6**, **Docker Stats**, and **Postman**. It is deliberately limited to local Juice Shop and read-only catalog/search requests. The k6 sample is capped at **10 virtual users**.

## Requirements (Windows)
- Docker Desktop running
- Grafana k6 installed (`winget install k6 --source winget`)
- Postman (optional for API smoke tests)

## 1) Start the target app
From the repository root:

```powershell
docker compose up -d
```
Open <http://localhost:3000>. Check container status:

```powershell
docker ps
```
Stop the app when finished:

```powershell
docker compose down
```

## 2) Verify APIs with Postman
Import `postman/JuiceShop_API_Checks.postman_collection.json` into Postman and run the collection. Requests are read-only catalog/search calls. Expected status is HTTP 200 and JSON.

## 3) Run k6
First run a small test:

```powershell
.\scripts\run-test.ps1 -VUs 2 -Duration 30s
```
Then (if local system is stable) try:

```powershell
.\scripts\run-test.ps1 -VUs 5 -Duration 1m
```
The script caps VUs at 10. It uses a 15-second ramp-up, the selected steady duration, and a 15-second ramp-down.

## 4) Monitor Docker resources
Open a separate PowerShell terminal:

```powershell
.\scripts\monitor-docker.ps1
```
Record CPU and `MEM USAGE / LIMIT` during the k6 run. Stop monitoring with Ctrl+C.

## 5) Capture/report results
k6 prints a summary including request count, RPS, failed-request rate, average, median, and p90/p95/p99. Record actual output; don't copy sample numbers from another run. For a reproducible report, record:
- Date/time and machine CPU/RAM/OS
- Juice Shop image version
- VU count and stages
- Total requests, RPS, error rate
- p50, p90, p95, p99 latency
- Docker CPU and memory observations
- Limitations and whether thresholds were met

## Safety / scope
Only use against the local Juice Shop instance you started. Do not point this script at a public, shared, production, or third-party host. It performs GET-only requests and does not submit transactions or alter data.
