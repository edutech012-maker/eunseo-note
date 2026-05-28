/**
 * 환경에 따라 로그를 출력하는 유틸리티
 */
const isDev = process.env.NODE_ENV === 'development';

export const logger = {
  /** @param message 로그 메시지 */
  info: (message: string, ...args: unknown[]) => {
    if (isDev) console.info(`[INFO] ${message}`, ...args);
  },
  /** @param message 경고 메시지 */
  warn: (message: string, ...args: unknown[]) => {
    if (isDev) console.warn(`[WARN] ${message}`, ...args);
  },
  /** @param message 에러 메시지 */
  error: (message: string, ...args: unknown[]) => {
    console.error(`[ERROR] ${message}`, ...args);
  },
};
