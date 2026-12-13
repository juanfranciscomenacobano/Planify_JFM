export type TaskPriority = "high" | "medium" | "low"
export type TaskStatus = "in-progress" | "pending" | "completed"

export type Task = {
    id: string,
    title: string,
    description: string,
    priority: TaskPriority,
    status: TaskStatus,
    createdAt: string,
    dueAt: string, 
}