# Select the driver for Tauri's WebView2 Runtime, independently of the Edge browser.
$ErrorActionPreference = 'Stop'
$client = 'Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}'
$keys = @("HKLM:\SOFTWARE\WOW6432Node\$client", "HKLM:\SOFTWARE\$client", "HKCU:\SOFTWARE\$client")
$version = $keys | ForEach-Object {
  Get-ItemPropertyValue -LiteralPath $_ -Name pv -ErrorAction SilentlyContinue
} | Where-Object { $_ -match '^[1-9]\d*\.\d+\.\d+\.\d+$' } | Select-Object -First 1
if (-not $version) { throw 'Cannot identify the installed WebView2 Runtime' }

$folder = Join-Path $env:RUNNER_TEMP "webview-driver-$version"
$driver = Join-Path $folder 'msedgedriver.exe'
$url = "https://msedgedriver.microsoft.com/$version/edgedriver_win64.zip"
Invoke-WebRequest -Uri $url -OutFile "$folder.zip" -MaximumRetryCount 2 -TimeoutSec 90
Expand-Archive -LiteralPath "$folder.zip" -DestinationPath $folder
$signature = Get-AuthenticodeSignature -LiteralPath $driver
if ($signature.Status -ne 'Valid' -or $signature.SignerCertificate.Subject -notmatch 'CN=Microsoft Corporation,') {
  throw 'Expected a Microsoft-signed Edge WebDriver'
}
$actual = & $driver --version
if ($LASTEXITCODE -ne 0 -or $actual -notmatch "^(?:Microsoft Edge WebDriver|MSEdgeDriver) $([regex]::Escape($version))( |$)") {
  throw "WebView2 $version does not match $actual"
}
Write-Host "WebView2 $version / $actual"
$folder | Add-Content -LiteralPath $env:GITHUB_PATH -Encoding utf8
"ALHANGEUL_GUI_EDGE_DRIVER=$driver" | Add-Content -LiteralPath $env:GITHUB_ENV -Encoding utf8
