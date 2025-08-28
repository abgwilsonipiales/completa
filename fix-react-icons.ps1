# Sistema de Diagnóstico y Corrección de React Icons
Write-Host "=== SISTEMA DE DIAGNÓSTICO REACT ICONS ===" -ForegroundColor Green

# Mapeo completo de iconos problemáticos a válidos
$iconReplacements = @{
    'FaTrendingUp' = 'FaArrowUp'
    'FaTrendingDown' = 'FaArrowDown'
    'FaPieChart' = 'FaChartBar'
    'FaRefresh' = 'FaRedo'
    'FaShield' = 'FaShieldAlt'
    'FaChartPie' = 'FaChartBar'
    'FaGlobe' = 'FaGlobeAmericas'
    'FaEnvelope' = 'FaEnvelopeOpen'
}

Write-Host "Buscando archivos React..." -ForegroundColor Yellow
$files = Get-ChildItem -Path "src" -Recurse -Include "*.jsx","*.js","*.tsx","*.ts"

Write-Host "Archivos encontrados: $($files.Count)" -ForegroundColor Cyan

foreach ($file in $files) {
    Write-Host "Procesando: $($file.Name)" -ForegroundColor White
    
    $content = Get-Content $file.FullName -Raw -ErrorAction SilentlyContinue
    
    if ($content) {
        $originalContent = $content
        
        # Aplicar cada reemplazo
        foreach ($replacement in $iconReplacements.GetEnumerator()) {
            if ($content -match $replacement.Key) {
                Write-Host "  - Reemplazando $($replacement.Key) → $($replacement.Value)" -ForegroundColor Yellow
                $content = $content -replace $replacement.Key, $replacement.Value
            }
        }
        
        # Solo escribir si hubo cambios
        if ($content -ne $originalContent) {
            Set-Content -Path $file.FullName -Value $content -Encoding UTF8
            Write-Host "  ✅ Archivo actualizado" -ForegroundColor Green
        }
    }
}

Write-Host "=== DIAGNÓSTICO COMPLETADO ===" -ForegroundColor Green
Write-Host "Verificando imports restantes..." -ForegroundColor Yellow

# Buscar imports problemáticos restantes
$problematicPatterns = @('FaTrending', 'FaPie', 'FaRefresh', 'FaShield[^A]')

foreach ($pattern in $problematicPatterns) {
    $matches = Select-String -Path "src\**\*.jsx", "src\**\*.js", "src\**\*.tsx", "src\**\*.ts" -Pattern $pattern -AllMatches -ErrorAction SilentlyContinue
    
    if ($matches) {
        Write-Host "⚠️  Encontrados imports problemáticos con patrón: $pattern" -ForegroundColor Red
        foreach ($match in $matches) {
            Write-Host "   $($match.Filename):$($match.LineNumber) - $($match.Line.Trim())" -ForegroundColor Red
        }
    }
}

Write-Host "=== CORRECCIÓN COMPLETADA ===" -ForegroundColor Green
