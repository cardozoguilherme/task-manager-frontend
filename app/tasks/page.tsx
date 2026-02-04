'use client';

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useDebounce } from 'use-debounce';
import { api } from '@/lib/api';
import { isAuthenticated } from '@/lib/auth';
import { useAuth } from '@/hooks/use-auth';
import { Task, TaskFilterDto, TaskStatus, CreateTaskDto } from '@/types';
import { TaskForm } from '@/components/tasks/task-form';
import { TaskList } from '@/components/tasks/task-list';
import { TaskFilters } from '@/components/tasks/task-filters';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { LogOut } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';

export default function TasksPage() {
  const router = useRouter();
  const { signOut } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [filters, setFilters] = useState<TaskFilterDto>({});
  const [debouncedSearch] = useDebounce(filters.search, 500);

  const debouncedFilters = useMemo(
    () => ({
      ...filters,
      search: debouncedSearch,
    }),
    [filters.status, debouncedSearch]
  );

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/signin');
      return;
    }
    loadTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router, debouncedFilters.status, debouncedFilters.search]);

  const loadTasks = async () => {
    try {
      setIsLoading(true);
      const data = await api.getTasks(debouncedFilters);
      setTasks(data);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error loading tasks');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateTask = async (data: CreateTaskDto) => {
    try {
      setIsCreating(true);
      const newTask = await api.createTask(data);
      setTasks([newTask, ...tasks]);
      toast.success('Task created successfully!');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error creating task');
      throw error;
    } finally {
      setIsCreating(false);
    }
  };

  const handleStatusChange = async (id: string, status: TaskStatus) => {
    try {
      const updatedTask = await api.updateTaskStatus(id, { status });
      setTasks(tasks.map((task) => (task.id === id ? updatedTask : task)));
      toast.success('Status updated successfully!');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error updating status');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.deleteTask(id);
      setTasks(tasks.filter((task) => task.id !== id));
      toast.success('Task deleted successfully!');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error deleting task');
    }
  };

  const handleSignOut = () => {
    signOut();
    toast.success('Logged out successfully!');
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold">Task Manager</h1>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button onClick={handleSignOut} variant="outline">
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <TaskFilters filters={filters} onFiltersChange={setFilters} />
            <TaskList
              tasks={tasks}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
              isLoading={isLoading}
            />
          </div>
          <div>
            <TaskForm onSubmit={handleCreateTask} isLoading={isCreating} />
          </div>
        </div>
      </div>
    </div>
  );
}
