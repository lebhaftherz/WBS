/** バックエンド (NestJS) が返す Task エンティティ */
export interface Task {
  id: string;
  /** タスク概要 */
  title: string;
  /** 担当者 */
  assignee: string;
  /** 開始日 (ISO 8601) */
  startDate: string;
  /** 終了日 / 締切 (ISO 8601) */
  endDate: string;
  /** 進捗率 (0-100) */
  progress: number;
  createdAt: string;
  updatedAt: string;
}

/** タスク作成フォームの入力値 */
export interface CreateTaskInput {
  title: string;
  assignee: string;
  startDate: string;
  endDate: string;
  progress: number;
}
