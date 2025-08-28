# CORRECCIÓN MASIVA DE REACT ICONS - APLICACIÓN COMPLETA
Write-Host "=== CORRECCIÓN MASIVA DE ICONOS REACT ===" -ForegroundColor Green

# Mapeo exhaustivo de todos los iconos problemáticos
$iconMap = @{
    'FaShield' = 'FaShieldAlt'
    'FaTrendingUp' = 'FaArrowUp' 
    'FaTrendingDown' = 'FaArrowDown'
    'FaPieChart' = 'FaChartBar'
    'FaRefresh' = 'FaRedo'
    'FaChartPie' = 'FaChartBar'
    'FaGlobe' = 'FaGlobeAmericas'
    'FaEnvelope' = 'FaEnvelopeOpen'
}

Write-Host "Iniciando corrección sistemática..." -ForegroundColor Yellow

# Obtener todos los archivos React
$files = Get-ChildItem -Path "src" -Recurse -Include "*.jsx","*.js","*.tsx","*.ts" -ErrorAction SilentlyContinue

$totalFiles = $files.Count
$processedFiles = 0
$fixedFiles = 0

Write-Host "Archivos a procesar: $totalFiles" -ForegroundColor Cyan

foreach ($file in $files) {
    $processedFiles++
    Write-Progress -Activity "Procesando archivos" -Status "Archivo $processedFiles de $totalFiles" -PercentComplete (($processedFiles / $totalFiles) * 100)
    
    try {
        $content = Get-Content $file.FullName -Raw -Encoding UTF8 -ErrorAction Stop
        $originalContent = $content
        $hasChanges = $false
        
        # Aplicar todos los reemplazos
        foreach ($icon in $iconMap.GetEnumerator()) {
            if ($content -like "*$($icon.Key)*") {
                $content = $content -replace $icon.Key, $icon.Value
                $hasChanges = $true
                Write-Host "  ✅ $($file.Name): $($icon.Key) → $($icon.Value)" -ForegroundColor Green
            }
        }
        
        # Guardar solo si hubo cambios
        if ($hasChanges) {
            Set-Content -Path $file.FullName -Value $content -Encoding UTF8
            $fixedFiles++
        }
        
    } catch {
        Write-Host "  ❌ Error procesando $($file.Name): $($_.Exception.Message)" -ForegroundColor Red
    }
}

Write-Progress -Completed -Activity "Procesando archivos"

Write-Host ""
Write-Host "=== RESUMEN DE CORRECCIÓN ===" -ForegroundColor Green
Write-Host "Archivos procesados: $processedFiles" -ForegroundColor White
Write-Host "Archivos corregidos: $fixedFiles" -ForegroundColor Yellow

# Verificación final
Write-Host ""
Write-Host "Verificando iconos restantes..." -ForegroundColor Yellow

$problematicIcons = @('FaShield[^A]', 'FaTrending', 'FaPieChart', 'FaRefresh[^V]')
$foundIssues = $false

foreach ($pattern in $problematicIcons) {
    try {
        $results = Select-String -Path "src\**\*.jsx", "src\**\*.js", "src\**\*.tsx", "src\**\*.ts" -Pattern $pattern -AllMatches -ErrorAction SilentlyContinue
        
        if ($results) {
            $foundIssues = $true
            Write-Host "⚠️  Encontrados iconos problemáticos: $pattern" -ForegroundColor Red
            foreach ($result in $results) {
                Write-Host "   📄 $($result.Filename):$($result.LineNumber)" -ForegroundColor Red
            }
        }
    } catch {
        # Silenciar errores de búsqueda
    }
}

if (-not $foundIssues) {
    Write-Host "✅ No se encontraron iconos problemáticos restantes" -ForegroundColor Green
} else {
    Write-Host "❌ Se encontraron iconos que requieren atención manual" -ForegroundColor Red
}

Write-Host ""
Write-Host "=== CORRECCIÓN COMPLETADA ===" -ForegroundColor Green
Write-Host "La aplicación debería funcionar sin errores de iconos en localhost" -ForegroundColor Cyan
