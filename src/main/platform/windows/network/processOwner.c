/* 只匹配当前 AppRoute 用户、桌面会话内的普通进程。无法取得身份时保留原联网方式。 */
#include <windows.h>
#include <sddl.h>
static BYTE route_sid[SECURITY_MAX_SID_SIZE];
static DWORD route_session;

__declspec(dllexport) BOOL AppRoute_SetUser(LPCWSTR sid, DWORD session)
{
    PSID parsed = NULL;
    if (!session || !ConvertStringSidToSidW(sid, &parsed)) return FALSE;
    BOOL ok = IsValidSid(parsed) && CopySid(sizeof(route_sid), route_sid, parsed);
    LocalFree(parsed);
    if (ok) route_session = session;
    return ok;
}

static BOOL app_route_process_allowed(HANDLE process)
{
    HANDLE token = NULL;
    DWORD session = 0, length = 0;
    TOKEN_ELEVATION elevation;
    union { TOKEN_USER align; BYTE data[sizeof(TOKEN_USER) + SECURITY_MAX_SID_SIZE]; } user;
    if (!route_session || !OpenProcessToken(process, TOKEN_QUERY, &token)) return FALSE;
    BOOL allowed = GetTokenInformation(token, TokenSessionId, &session, sizeof(session), &length) &&
        session == route_session &&
        GetTokenInformation(token, TokenElevation, &elevation, sizeof(elevation), &length) &&
        !elevation.TokenIsElevated &&
        GetTokenInformation(token, TokenUser, &user, sizeof(user), &length) &&
        EqualSid(user.align.User.Sid, route_sid);
    CloseHandle(token);
    return allowed;
}
