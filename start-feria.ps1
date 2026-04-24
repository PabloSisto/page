$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendDir = Join-Path $root "backend"
$frontendDir = Join-Path $root "frontend"
$backendUrl = "http://localhost:8080/api/fair-info"
$frontendUrl = "http://localhost:5173"
$backendSettings = Join-Path $backendDir "settings.xml"

function Test-Url {
    param(
        [Parameter(Mandatory = $true)]
        [string]$Url
    )

    try {
        $response = Invoke-WebRequest -Uri $Url -UseBasicParsing -TimeoutSec 3
        return $response.StatusCode -ge 200 -and $response.StatusCode -lt 500
    }
    catch {
        return $false
    }
}

function Wait-ForUrl {
    param(
        [Parameter(Mandatory = $true)]
        [string]$Url,
        [Parameter(Mandatory = $true)]
        [string]$Name,
        [int]$TimeoutSeconds = 120
    )

    $stopwatch = [System.Diagnostics.Stopwatch]::StartNew()
    while ($stopwatch.Elapsed.TotalSeconds -lt $TimeoutSeconds) {
        if (Test-Url -Url $Url) {
            Write-Host "$Name listo en $Url"
            return $true
        }

        Start-Sleep -Seconds 2
    }

    return $false
}

function Stop-ProcessOnPort {
    param(
        [Parameter(Mandatory = $true)]
        [int]$Port,
        [Parameter(Mandatory = $true)]
        [string]$Name
    )

    $connections = Get-NetTCPConnection -LocalPort $Port -ErrorAction SilentlyContinue |
        Select-Object -ExpandProperty OwningProcess -Unique

    if (-not $connections) {
        return
    }

    foreach ($processId in $connections) {
        if ($processId -and $processId -ne 0) {
            try {
                $process = Get-Process -Id $processId -ErrorAction Stop
                Write-Host "Cerrando proceso en puerto $Port ($Name): $($process.ProcessName) [$processId]"
                Stop-Process -Id $processId -Force -ErrorAction Stop
            }
            catch {
                Write-Host "No se pudo cerrar el proceso [$processId] en el puerto $Port"
            }
        }
    }

    Start-Sleep -Seconds 2
}

if (-not (Test-Path $backendDir)) {
    throw "No existe la carpeta backend en $backendDir"
}

if (-not (Test-Path $frontendDir)) {
    throw "No existe la carpeta frontend en $frontendDir"
}

Write-Host "Limpiando procesos previos..."
Stop-ProcessOnPort -Port 8080 -Name "Backend"
Stop-ProcessOnPort -Port 5173 -Name "Frontend"

Write-Host "Iniciando backend..."
$backendCommand = if (Test-Path $backendSettings) {
    "Set-Location '$backendDir'; mvn -s settings.xml spring-boot:run"
} else {
    "Set-Location '$backendDir'; mvn spring-boot:run"
}

Start-Process powershell -WorkingDirectory $backendDir -ArgumentList "-NoExit", "-Command", $backendCommand

Write-Host "Iniciando frontend..."
$frontendCommand = @"
Set-Location '$frontendDir'
if (-not (Test-Path 'node_modules')) {
    npm.cmd install
}
npm.cmd run dev
"@

Start-Process powershell -WorkingDirectory $frontendDir -ArgumentList "-NoExit", "-Command", $frontendCommand

Write-Host "Esperando a que el backend responda..."
if (-not (Wait-ForUrl -Url $backendUrl -Name "Backend")) {
    throw "El backend no respondio a tiempo en $backendUrl"
}

Write-Host "Esperando a que el frontend responda..."
if (-not (Wait-ForUrl -Url $frontendUrl -Name "Frontend")) {
    throw "El frontend no respondio a tiempo en $frontendUrl"
}

Write-Host "Abriendo la pagina en el navegador..."
Start-Process $frontendUrl
