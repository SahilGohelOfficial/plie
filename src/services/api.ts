import apiClient from './apiClient';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: {
      id: number;
      name: string;
      email: string;
    };
  };
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  price: string;
  location: string;
  image: string;
  tags: string[];
  isFavorite?: boolean;
}

export interface ApiEvent {
  event_id: number;
  event_date_id: number;
  event_name: string;
  event_profile_img: string;
  event_price_from: number;
  event_price_to: number;
  readable_from_date: string;
  readable_to_date: string;
  city: string;
  country: string;
  keywords: string[];
  danceStyles: Array<{ ds_name: string }>;
  isFavorite: number;
}

export interface EventsResponse {
  success: boolean;
  message: string;
  data: {
    events: ApiEvent[];
    total: number;
  };
}

export const authApi = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const formData = new FormData();
    formData.append('email', credentials.email);
    formData.append('password', credentials.password);

    const response = await apiClient.post<LoginResponse>('/login', formData);
    return response.data;
  },
};

export const eventsApi = {
  getEvents: async (token: string): Promise<EventsResponse> => {
    const response = await apiClient.post<EventsResponse>('/events-listing', {}, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  },
};
