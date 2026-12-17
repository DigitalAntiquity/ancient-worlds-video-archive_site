$ErrorActionPreference = 'Stop'
$repo = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$csv = Join-Path $repo 'catalogue\videos.csv'
function Invoke-Git([string[]]$Arguments) {
    $result = & git -C $repo @Arguments 2>&1
    if ($LASTEXITCODE -ne 0) { throw "Git failed: $($result -join ' ')" }
    return $result
}
try {
    if (-not (Test-Path -LiteralPath $csv)) { throw 'catalogue/videos.csv is missing.' }
    $rows = @(Import-Csv -LiteralPath $csv -Delimiter ';')
    if ($rows.Count -eq 0) { throw 'The CSV has no video rows. Add at least one video before uploading.' }
    $headers = @($rows[0].PSObject.Properties.Name)
    foreach ($required in @('youtube_video_id','youtube_url','catalogue_title','catalogue_title_es')) {
        if ($required -notin $headers) { throw "Missing CSV column: $required. Do not remove or rename the template headers." }
    }
    $seen = @{}
    for ($i=0; $i -lt $rows.Count; $i++) {
        $row = $rows[$i]
        $id = ([string]$row.youtube_video_id).Trim()
        $url = ([string]$row.youtube_url).Trim()
        if (-not $id -and $url -match '(?:youtu\.be/|[?&]v=|/embed/|/shorts/)([A-Za-z0-9_-]{11})') { $id = $Matches[1] }
        if ($id -notmatch '^[A-Za-z0-9_-]{11}$') { throw "Row $($i + 2): enter a valid YouTube ID or URL." }
        if (-not ([string]$row.catalogue_title).Trim()) { throw "Row $($i + 2): catalogue_title is required." }
        if ($seen.ContainsKey($id)) { throw "Row $($i + 2): duplicate YouTube ID $id." }
        $seen[$id] = $true
    }
    $root = (Invoke-Git @('rev-parse','--show-toplevel') | Select-Object -First 1).Trim()
    if ([IO.Path]::GetFullPath($root) -ne [IO.Path]::GetFullPath($repo)) { throw 'Run this BAT from the top-level awva repository folder.' }
    $origin = (Invoke-Git @('remote','get-url','origin') | Select-Object -First 1).Trim().ToLowerInvariant().TrimEnd('/')
    if ($origin -notin @('https://github.com/digitalantiquity/awva','https://github.com/digitalantiquity/awva.git','git@github.com:digitalantiquity/awva','git@github.com:digitalantiquity/awva.git','ssh://git@github.com/digitalantiquity/awva','ssh://git@github.com/digitalantiquity/awva.git')) { throw 'This clone must point to DigitalAntiquity/awva.' }
    $branch = (Invoke-Git @('branch','--show-current') | Select-Object -First 1).Trim()
    if ($branch -ne 'main') { throw 'Switch this clone to the main branch before uploading.' }
    $emailResult = & git -C $repo config user.email 2>$null
    $email = ([string]$emailResult).Trim()
    if ($LASTEXITCODE -ne 0 -or $email -notmatch '@users\.noreply\.github\.com$') { throw 'Configure this clone with your GitHub noreply address before uploading. See catalogue/CSV_GUIDE.md.' }
    $status = @(Invoke-Git @('status','--porcelain=v1','--untracked-files=all'))
    foreach ($line in $status) {
        $path = $line.Substring(3).Trim()
        if ($path -ne 'catalogue/videos.csv') { throw "Other local changes are present ($path). Keep this upload limited to catalogue/videos.csv." }
    }
    if (-not ($status | Where-Object { $_.Substring(3).Trim() -eq 'catalogue/videos.csv' })) { throw 'The CSV has no changes to upload.' }
    Write-Host 'Checking for website updates…'
    Invoke-Git @('fetch','origin') | Out-Null
    $counts = ((Invoke-Git @('rev-list','--left-right','--count','HEAD...origin/main') | Select-Object -First 1).Trim() -split '\s+')
    $ahead = [int]$counts[0]; $behind = [int]$counts[1]
    if ($ahead -gt 0) { throw 'This clone has local commits. Push or resolve them before uploading the CSV.' }
    if ($behind -gt 0) { Invoke-Git @('pull','--ff-only','origin','main') | Out-Null }
    Invoke-Git @('add','--','catalogue/videos.csv') | Out-Null
    $staged = @(Invoke-Git @('diff','--cached','--name-only'))
    if ($staged.Count -ne 1 -or $staged[0].Trim() -ne 'catalogue/videos.csv') { throw 'Only catalogue/videos.csv may be included in this upload.' }
    Invoke-Git @('-c','user.name=Digital Antiquity','-c',"user.email=$email",'commit','-m','Update video collection CSV') | ForEach-Object { Write-Host $_ }
    Invoke-Git @('push','origin','main') | ForEach-Object { Write-Host $_ }
    Write-Host 'CSV uploaded. GitHub Pages will refresh the website shortly.' -ForegroundColor Green
    exit 0
} catch {
    Write-Host "Upload stopped: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
