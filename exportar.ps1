# Se ejecuta en la terminal: .\exportar.ps1

# ==========================================================
# Exportar proyecto a un único archivo TXT
# Incluye:
#   - carpeta src
#   - carpeta yaak
#   - .env.local
#   - app.json
#   - package.json
#   - tsconfig.json
# ==========================================================

$outputFile = "proyecto_completo.txt"

# Crear archivo vacío (UTF-8)
"" | Out-File $outputFile -Encoding utf8

$root = (Get-Location).Path

$folders = @(
    "src",
    "yaak"
)

$rootFiles = @(
    ".env.local",
    "app.json",
    "package.json",
    "tsconfig.json"
)

# Obtener ruta relativa
function Get-RelativePath {
    param([string]$fullPath)

    return $fullPath.Substring($root.Length + 1).Replace("\","/")
}

# ----------------------------------------------------------
# ÍNDICE
# ----------------------------------------------------------

Add-Content $outputFile "============================================================"
Add-Content $outputFile "PROYECTO"
Add-Content $outputFile "============================================================"
Add-Content $outputFile ""
Add-Content $outputFile "Ruta: $root"
Add-Content $outputFile ""
Add-Content $outputFile "ARCHIVOS INCLUIDOS"
Add-Content $outputFile "------------------------------------------------------------"

foreach ($folder in $folders) {

    if (Test-Path $folder) {

        Get-ChildItem $folder -Recurse -File |
            Sort-Object FullName |
            ForEach-Object {

                Add-Content $outputFile (Get-RelativePath $_.FullName)

            }

    }

}

foreach ($file in $rootFiles) {

    if (Test-Path $file) {

        Add-Content $outputFile $file

    }

}

Add-Content $outputFile ""
Add-Content $outputFile ""
Add-Content $outputFile "============================================================"
Add-Content $outputFile "CONTENIDO DE LOS ARCHIVOS"
Add-Content $outputFile "============================================================"


# ----------------------------------------------------------
# Función para exportar un archivo
# ----------------------------------------------------------

function Export-File {

    param([string]$fullPath)

    if (!(Test-Path $fullPath)) {
        return
    }

    $relative = Get-RelativePath $fullPath

    Add-Content $outputFile ""
    Add-Content $outputFile "============================================================"
    Add-Content $outputFile "ARCHIVO: $relative"
    Add-Content $outputFile "============================================================"
    Add-Content $outputFile ""

    Get-Content $fullPath | Add-Content $outputFile

    Add-Content $outputFile ""
}

# ----------------------------------------------------------
# Exportar carpetas
# ----------------------------------------------------------

foreach ($folder in $folders) {

    if (Test-Path $folder) {

        Get-ChildItem $folder -Recurse -File |
            Sort-Object FullName |
            ForEach-Object {

                Export-File $_.FullName

            }

    }

}

# ----------------------------------------------------------
# Exportar archivos de la raíz
# ----------------------------------------------------------

foreach ($file in $rootFiles) {

    if (Test-Path $file) {

        Export-File (Join-Path $root $file)

    }

}

Write-Host ""
Write-Host "==============================================="
Write-Host "✔ Exportación finalizada."
Write-Host "Archivo generado: $outputFile"
Write-Host "==============================================="


# FORMATO DE SALIDA:

# ====================================================
# ARCHIVO: .\src\App.tsx
# ====================================================
# import React from 'react';
# ...

# ====================================================
# ARCHIVO: .\src\components\Button.tsx
# ====================================================
# ...

# ====================================================
# ARCHIVO: .\yaak\api.json
# ====================================================
# ...

# ====================================================
# ARCHIVO: package.json
# ====================================================
# {
#   ...
# }