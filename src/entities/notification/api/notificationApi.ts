import { api } from '../../../shared/api/apiClient';
import { mockApi, useApiMocks } from '@/shared/api/mockApi';
import type { NotificationResponse } from '../model/types';

export const notificationService = {
    getByAccountId: (): Promise<NotificationResponse[]> =>
        useApiMocks
            ? Promise.resolve(mockApi.notifications())
            : api
                .get<NotificationResponse[]>('/api/notification/get-by-account')
                .then((response) => response.data),
    getById: (notificationId: number): Promise<NotificationResponse> => api
            .get<NotificationResponse>('/api/notification/' + notificationId)
            .then((response) => response.data)
};