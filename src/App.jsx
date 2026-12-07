import { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Base44Logo } from "@/components/Base44Logo";
import { Plus, Trash2, CheckCircle2 } from "lucide-react";
import { AdminGate } from "@/seeds/AdminGate";
import { AskAssistant } from "@/seeds/AskAssistant";
import { Testimonials } from "@/seeds/Testimonials";
import { VipPerks } from "@/seeds/VipPerks";
import { WelcomeBanner } from "@/seeds/WelcomeBanner";
import HeroLogo from "@/components/HeroLogo";

const Task = base44.entities.Task;

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const fetchTasks = async () => {
    const data = await Task.list();
    setTasks(data);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    await Task.create({ title: newTaskTitle.trim(), completed: false });
    setNewTaskTitle("");
    fetchTasks();
  };

  const toggleTask = async (id, completed) => {
    await Task.update(id, { completed });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await Task.delete(id);
    fetchTasks();
  };

  const clearCompleted = async () => {
    await Promise.all(
      tasks.filter((t) => t.completed).map((t) => Task.delete(t.id))
    );
    fetchTasks();
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[color-mix(in_srgb,hsl(var(--theme-background-background-1))_100%,transparent)] via-[color-mix(in_srgb,hsl(var(--theme-background-background-2))_100%,transparent)] to-[color-mix(in_srgb,hsl(var(--theme-background-background-3))_30%,transparent)]">
      <HeroLogo />
      <div className="max-w-lg mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-semibold text-[hsl(var(--theme-foreground-text-1))] tracking-tight">
            <span className="inline-flex items-center gap-2 align-middle">
              <Base44Logo className="w-9 h-9" />
              <span className="font-bold">Base44</span>
              <span>Tasks</span>
            </span>
          </h1>
          {totalCount > 0 && (
            <p className="text-[hsl(var(--theme-muted-foreground-text-1))] mt-2 text-sm">
              {completedCount} of {totalCount} completed
            </p>
          )}
        </div>

        {/* Add Task Form */}
        <form onSubmit={handleSubmit} className="mb-8">
          <div className="flex gap-3">
            <Input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              placeholder="What needs to be done?"
              className="flex-1 h-12 bg-[hsl(var(--theme-background-background-2))] border-[hsl(var(--theme-border-border-1))] rounded-xl shadow-sm"
            />
            <Button
              type="submit"
              disabled={!newTaskTitle.trim()}
              className="h-12 px-5 rounded-xl bg-[hsl(var(--theme-foreground-background-1))] hover:bg-[hsl(var(--theme-primary-foreground-background-1))] shadow-sm"
            >
              <Plus className="w-5 h-5" />
            </Button>
          </div>
        </form>

        {/* Task List */}
        <div className="space-y-2">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="w-6 h-6 border-2 border-[hsl(var(--theme-border-border-1))] border-t-orange-500 rounded-full animate-spin" />
            </div>
          ) : tasks.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-[hsl(var(--theme-muted-foreground-text-2))]">No tasks yet. Add one above!</p>
            </div>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className="group flex items-center gap-4 p-4 bg-[hsl(var(--theme-background-background-2))] rounded-xl border border-[hsl(var(--theme-border-border-2))] shadow-sm hover:shadow-md transition-all duration-200"
              >
                <Checkbox
                  checked={task.completed}
                  onCheckedChange={(checked) => toggleTask(task.id, checked)}
                  className="w-5 h-5 rounded-md border-[hsl(var(--theme-border-border-3))] data-[state=checked]:bg-orange-500 data-[state=checked]:border-orange-500"
                />
                <span
                  className={`flex-1 text-slate-700 transition-all ${
                    task.completed ? "line-through text-slate-400" : ""
                  }`}
                >
                  {task.title}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => deleteTask(task.id)}
                  className="opacity-0 group-hover:opacity-100 h-8 w-8 text-[hsl(var(--theme-muted-foreground-text-2))] hover:text-[hsl(var(--theme-destructive-text-1))] hover:bg-[hsl(var(--theme-destructive-foreground-background-1))] transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))
          )}
        </div>

        <WelcomeBanner />
        <Testimonials />
        <VipPerks />
        <AskAssistant />
        <AdminGate>
          <p>Admin tools unlocked.</p>
        </AdminGate>
        {/* Footer */}
        {completedCount > 0 && (
          <div className="mt-8 text-center">
            <button
              onClick={clearCompleted}
              className="text-sm text-[hsl(var(--theme-muted-foreground-text-2))] hover:text-[hsl(var(--theme-muted-foreground-text-3))] transition-colors"
            >
              Clear completed
            </button>
          </div>
        )}
      </div>
    </div>
  );
}