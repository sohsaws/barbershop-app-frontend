function openTelegramChat(username: string | null | undefined) {
  if (!username) return;
  window.open(`https://t.me/${username}`, '_blank');
}

export { openTelegramChat };
