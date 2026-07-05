export type DiaryEntry = {
  id: string;
  user_id: string;
  email: string;
  entry_date: string; // YYYY-MM-DD
  title: string;
  feeling: string;
  content: string;
  created_at: string;
};

export type NewEntry = {
  entry_date: string;
  title: string;
  feeling: string;
  content: string;
  user_id: string;
  email: string;
};