export interface Message {
  id?: number;
  content: string;
  timestamp: string;
  sender_user_id?: any;
  sender_professor_id?: any;
  receiver_user_id?: any;
  receiver_professor_id?: any;
}
