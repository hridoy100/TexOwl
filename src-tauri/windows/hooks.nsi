; TypeTeX: modified from TexOwl (https://github.com/MatilyLabs/TexOwl), 2026-12-18: renamed to TypeTeX. See CHANGES.md.
; NSIS installer hooks for TypeTeX.
; Windows cannot overwrite a running program. If an older TypeTeX is still
; running (or left its backend behind), stop the backend and the TeX tools
; it started before any files are written.

!macro NSIS_HOOK_PREINSTALL
  nsExec::Exec 'taskkill /F /T /IM typetex-node.exe'
  Sleep 800
!macroend

; The installer registers .tex and .ltx with TypeTeX ("Open with", and the
; default when no other app was chosen). These keys also list TypeTeX in
; Settings > Apps > Default apps, so people can make it the default there;
; Windows lets only the user change an existing default.
!macro NSIS_HOOK_POSTINSTALL
  WriteRegStr SHCTX "Software\TypeTeX\TypeTeX\Capabilities" "ApplicationName" "TypeTeX"
  WriteRegStr SHCTX "Software\TypeTeX\TypeTeX\Capabilities" "ApplicationDescription" "Free, offline LaTeX editor"
  WriteRegStr SHCTX "Software\TypeTeX\TypeTeX\Capabilities" "ApplicationIcon" "$INSTDIR\typetex.exe,0"
  WriteRegStr SHCTX "Software\TypeTeX\TypeTeX\Capabilities\FileAssociations" ".tex" "LaTeX document"
  WriteRegStr SHCTX "Software\TypeTeX\TypeTeX\Capabilities\FileAssociations" ".ltx" "LaTeX document"
  WriteRegStr SHCTX "Software\RegisteredApplications" "TypeTeX" "Software\TypeTeX\TypeTeX\Capabilities"
  ; "Open with" list for .tex, even where another app is the default
  WriteRegStr SHCTX "Software\Classes\.tex\OpenWithProgids" "LaTeX document" ""
  WriteRegStr SHCTX "Software\Classes\.ltx\OpenWithProgids" "LaTeX document" ""
  WriteRegStr SHCTX "Software\Classes\Applications\typetex.exe\SupportedTypes" ".tex" ""
  WriteRegStr SHCTX "Software\Classes\Applications\typetex.exe\SupportedTypes" ".ltx" ""
  WriteRegStr SHCTX "Software\Classes\Applications\typetex.exe" "FriendlyAppName" "TypeTeX"
  ; Ask Explorer to pick up the new association.
  System::Call 'shell32::SHChangeNotify(i 0x08000000, i 0, p 0, p 0)'
!macroend

!macro NSIS_HOOK_PREUNINSTALL
  nsExec::Exec 'taskkill /F /T /IM typetex-node.exe'
  Sleep 800
!macroend

!macro NSIS_HOOK_POSTUNINSTALL
  DeleteRegValue SHCTX "Software\RegisteredApplications" "TypeTeX"
  DeleteRegKey SHCTX "Software\TypeTeX\TypeTeX\Capabilities"
  DeleteRegKey /ifempty SHCTX "Software\TypeTeX\TypeTeX"
  DeleteRegKey /ifempty SHCTX "Software\TypeTeX"
  DeleteRegValue SHCTX "Software\Classes\.tex\OpenWithProgids" "LaTeX document"
  DeleteRegValue SHCTX "Software\Classes\.ltx\OpenWithProgids" "LaTeX document"
  DeleteRegKey SHCTX "Software\Classes\Applications\typetex.exe"
  System::Call 'shell32::SHChangeNotify(i 0x08000000, i 0, p 0, p 0)'
!macroend
