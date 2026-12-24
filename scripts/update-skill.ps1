[CmdletBinding()]
param(
    [string]$Remote = 'origin',
    [string]$Branch = 'main'
)

$ErrorActionPreference = 'Stop'
$skillRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path

function Invoke-Git {
    param([string[]]$Arguments)

    $output = & git -C $skillRoot @Arguments 2>&1
    if ($LASTEXITCODE -ne 0) {
        throw "git $($Arguments -join ' ') 失败`n$($output -join [Environment]::NewLine)"
    }
    return @($output)
}

function Invoke-GlobalSync {
    $script = Join-Path $skillRoot 'scripts/sync-global.mjs'
    $output = & node $script 2>&1
    if ($LASTEXITCODE -ne 0) {
        throw "全局规则同步失败`n$($output -join [Environment]::NewLine)"
    }
    $output | ForEach-Object { Write-Output $_ }
}

try {
    $changes = @(Invoke-Git @('status', '--porcelain'))
    if ($changes.Count -gt 0) {
        [Console]::Error.WriteLine("skill 工作树存在未提交改动，已停止更新：$skillRoot")
        $changes | ForEach-Object { [Console]::Error.WriteLine($_) }
        exit 2
    }

    Invoke-Git @('fetch', $Remote, $Branch) | Out-Null

    $local = (Invoke-Git @('rev-parse', 'HEAD')).Trim()
    $remoteRef = "$Remote/$Branch"
    $remote = (Invoke-Git @('rev-parse', $remoteRef)).Trim()

    if ($local -eq $remote) {
        Write-Output "agents-rules 已是最新：$local"
        Invoke-GlobalSync
        exit 0
    }

    & git -C $skillRoot merge-base --is-ancestor HEAD $remoteRef
    $localIsAncestor = $LASTEXITCODE -eq 0
    if ($localIsAncestor) {
        Invoke-Git @('pull', '--ff-only', $Remote, $Branch) | ForEach-Object { Write-Output $_ }
        $updated = (Invoke-Git @('rev-parse', 'HEAD')).Trim()
        Write-Output "agents-rules 已更新到：$updated"
        Invoke-GlobalSync
        exit 0
    }

    & git -C $skillRoot merge-base --is-ancestor $remoteRef HEAD
    if ($LASTEXITCODE -eq 0) {
        throw "本地 skill 提交领先 $remoteRef，已停止自动更新。请先确认是否需要 push。"
    }

    throw "本地 skill 与 $remoteRef 已分叉，已停止自动更新。请由用户决定如何处理。"
}
catch {
    Write-Error $_
    exit 1
}
