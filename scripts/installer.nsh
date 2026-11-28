; 与早期目录安装保持一致。one-click 默认使用 npm 名 app-route，会导致双份安装。
!undef APP_FILENAME
!define APP_FILENAME "AppRoute"

!macro customUnInstall
  ${ifNot} ${isUpdated}
    ${If} ${FileExists} "$INSTDIR\resources\app\windows\network\AppRoute.NetworkSetup.exe"
      ExecWait '"$INSTDIR\resources\app\windows\network\AppRoute.NetworkSetup.exe" remove' $0
      ${If} $0 != 0
        SetErrorLevel 1
        Abort
      ${EndIf}
    ${EndIf}
  ${endIf}
!macroend
