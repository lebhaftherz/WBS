import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  GanttItem,
  GanttViewType,
  NgxGanttModule,
} from '@worktile/gantt';
import { TaskService } from './task.service';
import { Task, CreateTaskInput } from './task.model';

/** 今日を YYYY-MM-DD 形式で返す（date input の初期値用） */
function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

@Component({
  selector: 'app-root',
  imports: [FormsModule, NgxGanttModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  private readonly taskService = inject(TaskService);

  /** ガントチャートの表示単位 */
  readonly viewType = GanttViewType.day;

  /** 取得済みタスク一覧 */
  readonly tasks = signal<Task[]>([]);
  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  /** 入力フォームのモデル */
  form: CreateTaskInput = this.emptyForm();

  /** Task[] → ガントチャート用 GanttItem[] へ変換 */
  readonly ganttItems = computed<GanttItem[]>(() =>
    this.tasks().map((t) => ({
      id: t.id,
      title: t.title,
      start: this.toUnix(t.startDate),
      end: this.toUnix(t.endDate),
      progress: t.progress / 100,
      origin: t,
    })),
  );

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.loading.set(true);
    this.taskService.list().subscribe({
      next: (tasks) => {
        this.tasks.set(tasks);
        this.loading.set(false);
      },
      error: (err) => this.handleError(err, 'タスクの取得に失敗しました'),
    });
  }

  addTask(): void {
    this.errorMessage.set(null);

    if (!this.form.title.trim() || !this.form.assignee.trim()) {
      this.errorMessage.set('タスク概要と担当者は必須です');
      return;
    }
    if (this.form.endDate < this.form.startDate) {
      this.errorMessage.set('締切日は開始日以降にしてください');
      return;
    }

    this.taskService.create(this.form).subscribe({
      next: (created) => {
        this.tasks.update((list) => [...list, created]);
        this.form = this.emptyForm();
      },
      error: (err) => this.handleError(err, 'タスクの登録に失敗しました'),
    });
  }

  deleteTask(id: string): void {
    this.taskService.remove(id).subscribe({
      next: () => this.tasks.update((list) => list.filter((t) => t.id !== id)),
      error: (err) => this.handleError(err, 'タスクの削除に失敗しました'),
    });
  }

  /** テンプレートで使う日付フォーマッタ (YYYY-MM-DD) */
  formatDate(iso: string | undefined | null): string {
    return iso ? iso.slice(0, 10) : '';
  }

  private emptyForm(): CreateTaskInput {
    const today = todayStr();
    return {
      title: '',
      assignee: '',
      startDate: today,
      endDate: today,
      progress: 0,
    };
  }

  /** ISO 文字列 → ngx-gantt が扱う unix 秒 */
  private toUnix(iso: string): number {
    return Math.floor(new Date(iso).getTime() / 1000);
  }

  private handleError(err: unknown, fallback: string): void {
    this.loading.set(false);
    console.error(err);
    this.errorMessage.set(fallback);
  }
}
