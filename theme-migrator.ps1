$files = Get-ChildItem -Path "src" -Recurse -Include *.tsx,*.ts,*.css

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw

    # Backgrounds
    $content = $content -replace 'bg-\[#080B10\]', 'bg-dark-bg'
    $content = $content -replace 'bg-\[#0A0E14\]', 'bg-dark-bg'
    $content = $content -replace 'bg-\[#0D1117\]', 'bg-dark-surface'
    $content = $content -replace 'bg-\[#11161D\]', 'bg-dark-card'
    
    # Text colors
    $content = $content -replace 'text-white', 'text-dark-text'
    $content = $content -replace 'text-slate-100', 'text-dark-text'
    $content = $content -replace 'text-slate-200', 'text-dark-text'
    $content = $content -replace 'text-slate-300', 'text-dark-text'
    $content = $content -replace 'text-slate-400', 'text-dark-muted'
    $content = $content -replace 'text-slate-500', 'text-dark-muted'

    # Hardcoded borders if any
    $content = $content -replace 'border-\[#1E2837\]', 'border-dark-border'
    
    Set-Content -Path $file.FullName -Value $content
}
