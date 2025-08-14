import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { List as ListIcon, CheckCircle, Clock, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface Stats {
    totalLists: number;
    totalTasks: number;
    completedTasks: number;
    pendingTasks: number;
}

interface TaskListType {
    id: number;
    name: string;
}

interface TaskType {
    id: number;
    title: string;
    is_completed: boolean;
    list?: TaskListType | null;
}

interface FlashMessages {
    success?: string;
    error?: string;
}

interface DashboardProps {
    stats: Stats;
    lists: TaskListType[];
    tasks: TaskType[];
    flash: FlashMessages;
}

export default function Dashboard({
    stats,
    lists,
    tasks,
    flash
}: DashboardProps) {
    const {
        totalLists,
        totalTasks,
        completedTasks,
        pendingTasks
    } = stats;

    return (
        <AppLayout>
            <Head title="Dashboard" />

            <div className="container mx-auto px-4 sm:px-6 py-8">
                {/* Top Bar */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
                        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1 sm:mt-2">
                            Track your productivity and manage tasks efficiently
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                        <Button asChild className="w-full sm:w-auto">
                            <Link href="/lists" className="flex items-center">
                                <Plus className="mr-2 h-4 w-4" /> New List
                            </Link>
                        </Button>
                        <Button asChild className="w-full sm:w-auto">
                            <Link href="/tasks" className="flex items-center">
                                <Plus className="mr-2 h-4 w-4" /> New Task
                            </Link>
                        </Button>
                    </div>
                </div>

                {/* Flash Messages */}
                {(flash.success || flash.error) && (
                    <div className="mb-6">
                        {flash.success && (
                            <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg text-sm">
                                {flash.success}
                            </div>
                        )}
                        {flash.error && (
                            <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg text-sm">
                                {flash.error}
                            </div>
                        )}
                    </div>
                )}

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <Card className="hover:shadow-md transition-shadow">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium text-gray-500">Total Lists</CardTitle>
                            <ListIcon className="h-5 w-5 text-gray-400" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{totalLists}</div>
                            <p className="text-xs text-gray-500 mt-1">All your task lists</p>
                        </CardContent>
                    </Card>

                    <Card className="hover:shadow-md transition-shadow">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium text-gray-500">Total Tasks</CardTitle>
                            <ListIcon className="h-5 w-5 text-gray-400" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{totalTasks}</div>
                            <p className="text-xs text-gray-500 mt-1">All tasks created</p>
                        </CardContent>
                    </Card>

                    <Card className="hover:shadow-md transition-shadow">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium text-gray-500">Pending Tasks</CardTitle>
                            <Clock className="h-5 w-5 text-yellow-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{pendingTasks}</div>
                            <p className="text-xs text-gray-500 mt-1">Tasks to complete</p>
                        </CardContent>
                    </Card>

                    <Card className="hover:shadow-md transition-shadow">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium text-gray-500">Completed Tasks</CardTitle>
                            <CheckCircle className="h-5 w-5 text-green-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{completedTasks}</div>
                            <p className="text-xs text-gray-500 mt-1">Tasks finished</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Quick Actions & Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card className="h-full">
                        <CardHeader>
                            <CardTitle className="text-lg">Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Button asChild variant="outline" className="w-full justify-start">
                                <Link href="/lists" className="flex items-center">
                                    <ListIcon className="mr-2 h-4 w-4" />
                                    View All Lists ({lists.length})
                                </Link>
                            </Button>
                            <Button asChild variant="outline" className="w-full justify-start">
                                <Link href="/tasks" className="flex items-center">
                                    <ListIcon className="mr-2 h-4 w-4" />
                                    View All Tasks ({tasks.length})
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>

                    <Card className="h-full">
                        <CardHeader>
                            <CardTitle className="text-lg">Recent Activity</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {tasks.length > 0 ? (
                                <div className="space-y-4">
                                    {tasks.slice(0, 3).map(task => (
                                        <div 
                                            key={task.id} 
                                            className={`p-3 rounded-lg border ${task.is_completed ? 'bg-green-50 border-green-100' : 'bg-gray-50 border-gray-100'}`}
                                        >
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <p className="font-medium text-gray-900">{task.title}</p>
                                                    <p className="text-sm text-gray-500 mt-1">
                                                        {task.list?.name || 'No list'}
                                                    </p>
                                                </div>
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                    task.is_completed 
                                                        ? 'bg-green-100 text-green-800' 
                                                        : 'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                    {task.is_completed ? 'Completed' : 'Pending'}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-8">
                                    <p className="text-gray-500">No recent activity</p>
                                    <Button asChild variant="link" className="mt-2">
                                        <Link href="/tasks/create">Create your first task</Link>
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}