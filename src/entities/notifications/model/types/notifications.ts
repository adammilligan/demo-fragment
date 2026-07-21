export interface INotification {
  created_at: string;
  id: number;
  title: string;
  viewed: boolean;
}

export interface INotificationResponse {
  notifications: INotification[];
  page: number;
  per_page: number;
  total_items: number;
  unviewed_notifications_count: number;
}

export interface IUnviewedNotificationsResponse {
  unviewed_count: number;
}

export interface INotificationButton {
  button_text: string;
  error_message: string | null;
  link_allowed: boolean;
  mobile_screen: string;
  params: { casting_id?: number; project_id?: number; user_id?: number };
  casting_id: number;
  project_id: number;
  screen: string;
  web_path: string;
}

export interface INotificationLink {
  button_text: string;
  error_message: string | null;
  link_allowed: boolean;
  link_id: number;
  mobile_screen: string;
  params: { casting_id?: number; project_id?: number; user_id?: number };
  screen: string;
  web_path: string;
}

export interface INotificationInfo {
  id: number;
  button?: INotificationButton;
  title: string;
  links: INotificationLink[];
  message: string;
  created_at: string;
  image_url: null | string;
}

export interface INotificationInfoResponse {
  notification: INotificationInfo;
}

export type TNotificationTypeTheme = 'light' | 'dark';
