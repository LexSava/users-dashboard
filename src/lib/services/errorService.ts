export enum ErrorType {
  NOT_FOUND = "NOT_FOUND",
  NETWORK_ERROR = "NETWORK_ERROR",
  TIMEOUT = "TIMEOUT",
  API_UNAVAILABLE = "API_UNAVAILABLE",
  UNKNOWN = "UNKNOWN",
}

export enum ErrorContext {
  USERS_LIST = "USERS_LIST",
  USER_DETAIL = "USER_DETAIL",
  GENERAL = "GENERAL",
}

interface ErrorMessageConfig {
  [ErrorContext.USERS_LIST]: {
    [key in ErrorType]: string;
  };
  [ErrorContext.USER_DETAIL]: {
    [key in ErrorType]: string;
  };
  [ErrorContext.GENERAL]: {
    [key in ErrorType]: string;
  };
}

const ERROR_MESSAGES: ErrorMessageConfig = {
  [ErrorContext.USERS_LIST]: {
    [ErrorType.NOT_FOUND]:
      "The API endpoint is not available. Please check your connection or try again later.",
    [ErrorType.NETWORK_ERROR]:
      "Network error. Please check your internet connection and try again.",
    [ErrorType.TIMEOUT]: "The request took too long. Please try again.",
    [ErrorType.API_UNAVAILABLE]:
      "The API endpoint is not available. Please check your connection or try again later.",
    [ErrorType.UNKNOWN]: "Failed to load users. Please try again.",
  },
  [ErrorContext.USER_DETAIL]: {
    [ErrorType.NOT_FOUND]: "User not found or the API is unavailable. Please try again later.",
    [ErrorType.NETWORK_ERROR]:
      "Network error. Please check your internet connection and try again.",
    [ErrorType.TIMEOUT]: "The request took too long. Please try again.",
    [ErrorType.API_UNAVAILABLE]:
      "User not found or the API is unavailable. Please try again later.",
    [ErrorType.UNKNOWN]: "Failed to load user details. Please try again.",
  },
  [ErrorContext.GENERAL]: {
    [ErrorType.NOT_FOUND]: "The requested resource was not found.",
    [ErrorType.NETWORK_ERROR]:
      "Network error. Please check your internet connection and try again.",
    [ErrorType.TIMEOUT]: "The request took too long. Please try again.",
    [ErrorType.API_UNAVAILABLE]: "The service is currently unavailable. Please try again later.",
    [ErrorType.UNKNOWN]: "An unexpected error occurred. Please try again.",
  },
};

export function detectErrorType(error: Error | string): ErrorType {
  const errorMessage = typeof error === "string" ? error : error.message.toLowerCase();

  if (errorMessage.includes("404") || errorMessage.includes("not found")) {
    return ErrorType.NOT_FOUND;
  }

  if (errorMessage.includes("network") || errorMessage.includes("fetch")) {
    return ErrorType.NETWORK_ERROR;
  }

  if (errorMessage.includes("timeout")) {
    return ErrorType.TIMEOUT;
  }

  if (
    errorMessage.includes("unavailable") ||
    errorMessage.includes("503") ||
    errorMessage.includes("502") ||
    errorMessage.includes("500")
  ) {
    return ErrorType.API_UNAVAILABLE;
  }

  return ErrorType.UNKNOWN;
}

export function getErrorMessage(
  error: Error | string,
  context: ErrorContext = ErrorContext.GENERAL
): string {
  const errorType = detectErrorType(error);
  return ERROR_MESSAGES[context][errorType];
}

export const errorService = {
  getUsersListError: (error: Error | string): string => {
    return getErrorMessage(error, ErrorContext.USERS_LIST);
  },

  getUserDetailError: (error: Error | string): string => {
    return getErrorMessage(error, ErrorContext.USER_DETAIL);
  },

  getGeneralError: (error: Error | string): string => {
    return getErrorMessage(error, ErrorContext.GENERAL);
  },

  detectErrorType,
  getErrorMessage,
};
