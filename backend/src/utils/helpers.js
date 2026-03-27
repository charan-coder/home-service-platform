export const nowTimestamp = () => new Date().toISOString();

export function buildNotification({ userId, title, message, type = 'info' }) {
  return {
    userId,
    title,
    message,
    type,
    isRead: false,
    createdAt: nowTimestamp()
  };
}
