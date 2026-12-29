@echo off
setlocal enabledelayedexpansion

set "CLASH_DIR=%APPDATA%\com.follow\clash"

echo ========================================
echo   FlClash 规则缓存清理工具（通用版）
echo ========================================
echo.

if not exist "%CLASH_DIR%" (
    echo [错误] 未找到 FlClash 数据目录：
    echo        %CLASH_DIR%
    echo 请确认已安装并至少运行过一次 FlClash。
    echo.
    pause
    exit /b 1
)

set /a COUNT=0

rem 1. 清理各订阅下的 rule-providers 规则缓存
if exist "%CLASH_DIR%\profiles\providers" (
    for /d %%P in ("%CLASH_DIR%\profiles\providers\*") do (
        if exist "%%P\rules" (
            for %%F in ("%%P\rules\*") do (
                del /f /q "%%F" >nul 2>&1
                if not exist "%%F" set /a COUNT+=1
            )
        )
    )
)

rem 2. 清理 rule-set 编译缓存
if exist "%CLASH_DIR%\rule-set-cache" (
    for %%F in ("%CLASH_DIR%\rule-set-cache\*") do (
        del /f /q "%%F" >nul 2>&1
        if not exist "%%F" set /a COUNT+=1
    )
)

rem 3. 清理 HTTP ETag 缓存
if exist "%CLASH_DIR%\etag-cache" (
    for %%F in ("%CLASH_DIR%\etag-cache\*") do (
        del /f /q "%%F" >nul 2>&1
        if not exist "%%F" set /a COUNT+=1
    )
)

echo [完成] 已清理 !COUNT! 个规则缓存文件。
echo.
echo 下一步操作：
echo  在「配置」页点一下 「同步」（因为缓存已经被清掉了，同步重载配置时会立刻重新从 GitHub 下载）
echo.
pause