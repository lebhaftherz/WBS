import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
export declare class TasksController {
    private readonly tasksService;
    constructor(tasksService: TasksService);
    create(dto: CreateTaskDto): Promise<{
        id: string;
        title: string;
        assignee: string;
        startDate: Date;
        endDate: Date;
        progress: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findAll(): Promise<{
        id: string;
        title: string;
        assignee: string;
        startDate: Date;
        endDate: Date;
        progress: number;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        title: string;
        assignee: string;
        startDate: Date;
        endDate: Date;
        progress: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: string, dto: UpdateTaskDto): Promise<{
        id: string;
        title: string;
        assignee: string;
        startDate: Date;
        endDate: Date;
        progress: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<void>;
}
