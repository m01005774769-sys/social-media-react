export function TimeAgo(date: string): string {

    const now = new Date();
    const postDate = new Date(date);

    const diff = now.getTime() - postDate.getTime();

    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const weeks = Math.floor(days / 7);
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);

    if (seconds < 60) return "Just now";

    if (minutes < 60) return `${minutes}min ago`;

    if (hours < 24) return `${hours}h ago`;

    if (days < 7) return `${days}d ago`;

    if (days < 30) return `${weeks}w ago`;

    if (days < 365) return `${months}mo ago`;

    return `${years}y ago`;
}