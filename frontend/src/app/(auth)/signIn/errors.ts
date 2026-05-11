export type SignInRedirectErrorCode =
    | "missing_token"
    | "invalid_token"
    | "verify_failed";

export type SignInActionErrorCode =
    | "missing_username"
    | "invalid_username"
    | "session_expired"
    | "rate_limited"
    | "service_unavailable"
    | "server_error"
    | "network_error";

export function getRedirectErrorMessage(
    code: string | null | undefined,
): string | null {
    switch (code) {
        case "missing_token":
            return "That sign-in link is missing information. Please request a new one.";
        case "invalid_token":
            return "That sign-in link is invalid or expired. Please request a new one.";
        case "verify_failed":
            return "We couldn’t verify that sign-in link. Please request a new one.";
        case null:
        case undefined:
        case "":
            return null;
        default:
            return "We couldn’t complete sign-in. Please try again.";
    }
}

export function getActionErrorMessageFromStatus(status: number): {
    errorCode: SignInActionErrorCode;
    errorMessage: string;
} {
    if (status === 400 || status === 422) {
        return {
            errorCode: "invalid_username",
            errorMessage:
                "That doesn’t look right. Check your email/username and try again.",
        };
    }
    if (status === 401 || status === 403) {
        return {
            errorCode: "session_expired",
            errorMessage:
                "Your session expired. Refresh the page and try again.",
        };
    }
    if (status === 404) {
        return {
            errorCode: "service_unavailable",
            errorMessage:
                "Sign-in service is unavailable right now. Please try again in a moment.",
        };
    }
    if (status === 429) {
        return {
            errorCode: "rate_limited",
            errorMessage:
                "Too many requests. Please wait a minute and try again.",
        };
    }
    if (status >= 500) {
        return {
            errorCode: "server_error",
            errorMessage:
                "We’re having trouble sending your link right now. Please try again.",
        };
    }
    return {
        errorCode: "server_error",
        errorMessage: "We couldn’t send your magic link. Please try again.",
    };
}
