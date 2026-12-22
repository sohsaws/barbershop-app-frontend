export interface NotificationResponse {
    id: number;
    title: string;
    description: string;
    read: boolean;
    readDate: string | null;
    createdAt: string;
    updatedAt: string;
}