# Fragmentos del Grimorio - Registra los comandos del bot de Discord desde Windows (plan B, desde la 1.9.1).
# Sirve cuando GitHub Actions no corre el flujo "Registrar los comandos del bot de Discord".
# Hace lo mismo que ese flujo: lee la lista de tools\discord-comandos.json, conserva el comando de entrada de la
# Actividad si existe y reemplaza los comandos de la app en Discord. No necesita Node ni instalar nada.
#
# Uso, en la carpeta del repositorio (GitHub Desktop -> Repository -> Show in Explorer):
#   1. En la barra de direcciones del Explorador escribe  powershell  y pulsa Enter.
#   2. Escribe:  powershell -ExecutionPolicy Bypass -File tools\discord-comandos.ps1
#   3. Pega el token del bot cuando lo pida (no se ve al pegarlo) y pulsa Enter.
# El token solo queda en esta ventana mientras corre: no se guarda en ningún archivo ni se manda a otro sitio que Discord.

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12

$raiz = Split-Path -Parent $PSScriptRoot
$meta = Get-Content -LiteralPath (Join-Path $raiz 'data\meta.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$app = [string]$meta.discord.clientId
if ($app -notmatch '^\d{17,20}$') { Write-Host 'data\meta.json no tiene discord.clientId (el ID de la aplicación).' -ForegroundColor Red; exit 1 }
# Guardar en una variable antes de @(): Windows PowerShell 5.1 y PowerShell 7 tratan distinto las listas de JSON.
$leidos = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'discord-comandos.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$comandos = @($leidos)

$api = if ($env:GRIMORIO_DISCORD_API) { $env:GRIMORIO_DISCORD_API } else { 'https://discord.com/api/v10' }
$url = "$api/applications/$app/commands"

Write-Host ''
Write-Host "Fragmentos del Grimorio: registrar $($comandos.Count) comandos en la app $app" -ForegroundColor Yellow
$seguro = Read-Host 'Pega el token del bot (no se ve al pegarlo) y pulsa Enter' -AsSecureString
$token = ([System.Net.NetworkCredential]::new('', $seguro).Password).Trim()
if (-not $token) { Write-Host 'No pegaste ningún token.' -ForegroundColor Red; exit 1 }
$cab = @{ Authorization = "Bot $token"; 'User-Agent' = 'FragmentosDelGrimorio (https://grimorix.org, 1.9)' }

function Error-Discord($e, $que) {
  $codigo = $null
  try { $codigo = [int]$e.Exception.Response.StatusCode } catch {}
  if ($codigo -eq 401) { Write-Host 'Discord rechazó el token (401). Copia uno nuevo en Developer Portal -> Bot -> Restablecer token.' -ForegroundColor Red }
  elseif ($codigo) { Write-Host "Discord respondió $codigo al $que. $($e.ErrorDetails.Message)" -ForegroundColor Red }
  else { Write-Host "No pude conectar con Discord al $que. $($e.Exception.Message)" -ForegroundColor Red }
  exit 1
}

# Conservar el comando de entrada de la Actividad (tipo 4): sin él, Discord rechaza el cambio.
try { $r = Invoke-RestMethod -Uri $url -Headers $cab -Method Get } catch { Error-Discord $_ 'leer los comandos' }
$actuales = @($r)
$entrada = @($actuales | Where-Object { $_.type -eq 4 } | ForEach-Object {
  $c = [ordered]@{ name = $_.name; description = $_.description; type = 4; handler = $_.handler }
  if ($null -ne $_.integration_types) { $c.integration_types = @($_.integration_types) }
  if ($null -ne $_.contexts) { $c.contexts = @($_.contexts) }
  [pscustomobject]$c
})

$lista = @($comandos) + @($entrada)
$cuerpo = ConvertTo-Json -InputObject $lista -Depth 20 -Compress
try {
  $r = Invoke-RestMethod -Uri $url -Headers $cab -Method Put -ContentType 'application/json; charset=utf-8' -Body ([Text.Encoding]::UTF8.GetBytes($cuerpo))
} catch { Error-Discord $_ 'registrar los comandos' }
$hechos = @($r)

$nombres = ($hechos | ForEach-Object { if ($_.type -eq 4) { "$($_.name) (entrada de la Actividad)" } else { '/' + $_.name } }) -join ', '
Write-Host ''
Write-Host "OK: $($hechos.Count) comandos registrados: $nombres" -ForegroundColor Green
Write-Host 'Pueden tardar unos minutos en salir en Discord (Ctrl + R para recargar). Ya puedes cerrar esta ventana.'
