param(
  [ValidateRange(1,10)][int]$VUs = 5,
  [ValidateSet('30s','1m','2m')][string]$Duration = '1m',
  [string]$BaseUrl = 'http://localhost:3000'
)
Write-Host "Target: $BaseUrl | VUs cap: $VUs | Duration profile: $Duration"
Write-Warning 'Use only against your local Juice Shop instance. This script caps VUs at 10.'
if ($VUs -gt 10) { throw 'VU limit is 10 for this sample project.' }
$env:BASE_URL = $BaseUrl
$env:MAX_VUS = "$VUs"
$env:DURATION = $Duration
k6 run --summary-trend-stats="avg,min,med,max,p(90),p(95),p(99)" .\k6\juice_shop_load_test.js
