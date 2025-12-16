'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
  BarChart3,
  Users,
  FolderKanban,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  Plus,
} from 'lucide-react';

const stats = [
  {
    title: 'Total Projects',
    value: '24',
    change: '+12%',
    trend: 'up',
    icon: FolderKanban,
  },
  {
    title: 'Team Members',
    value: '18',
    change: '+3',
    trend: 'up',
    icon: Users,
  },
  {
    title: 'Tasks Completed',
    value: '847',
    change: '+23%',
    trend: 'up',
    icon: CheckCircle2,
  },
  {
    title: 'Pending Tasks',
    value: '12',
    change: '-5',
    trend: 'down',
    icon: AlertCircle,
  },
];

const recentProjects = [
  {
    id: 1,
    name: 'Website Redesign',
    status: 'In Progress',
    progress: 65,
    members: 5,
    dueDate: '2024-02-15',
  },
  {
    id: 2,
    name: 'Mobile App Development',
    status: 'In Progress',
    progress: 40,
    members: 8,
    dueDate: '2024-03-01',
  },
  {
    id: 3,
    name: 'Marketing Campaign',
    status: 'Planning',
    progress: 15,
    members: 4,
    dueDate: '2024-02-20',
  },
  {
    id: 4,
    name: 'API Integration',
    status: 'Completed',
    progress: 100,
    members: 3,
    dueDate: '2024-01-30',
  },
];

const recentActivity = [
  {
    id: 1,
    user: 'Sarah Johnson',
    action: 'completed task',
    target: 'Update homepage design',
    time: '2 hours ago',
  },
  {
    id: 2,
    user: 'Michael Chen',
    action: 'created project',
    target: 'Q1 Marketing Plan',
    time: '4 hours ago',
  },
  {
    id: 3,
    user: 'Emily Rodriguez',
    action: 'commented on',
    target: 'Mobile App Prototype',
    time: '5 hours ago',
  },
  {
    id: 4,
    user: 'David Martinez',
    action: 'added member to',
    target: 'Website Redesign',
    time: '1 day ago',
  },
];

export default function DashboardPage() {
  return (
    <div className="pt-32 pb-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Welcome back! Here is what is happening with your projects.
            </p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <Badge
                      variant={stat.trend === 'up' ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {stat.change}
                    </Badge>
                  </div>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">
                    {stat.title}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-3 mb-8">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Recent Projects</CardTitle>
              <CardDescription>
                Track progress of your active projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentProjects.map((project) => (
                  <div
                    key={project.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold">{project.name}</h3>
                        <Badge
                          variant={
                            project.status === 'Completed'
                              ? 'default'
                              : 'secondary'
                          }
                        >
                          {project.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          <span>{project.members} members</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>Due {project.dueDate}</span>
                        </div>
                      </div>
                      <div className="mt-3">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-muted-foreground">
                            Progress
                          </span>
                          <span className="font-medium">{project.progress}%</span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-all"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest team updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 shrink-0">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm">
                        <span className="font-medium">{activity.user}</span>{' '}
                        <span className="text-muted-foreground">
                          {activity.action}
                        </span>{' '}
                        <span className="font-medium">{activity.target}</span>
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Performance Overview</CardTitle>
            <CardDescription>
              Track your team performance and productivity
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="week" className="w-full">
              <TabsList>
                <TabsTrigger value="week">This Week</TabsTrigger>
                <TabsTrigger value="month">This Month</TabsTrigger>
                <TabsTrigger value="year">This Year</TabsTrigger>
              </TabsList>
              <TabsContent value="week" className="pt-6">
                <div className="h-64 flex items-center justify-center border rounded-lg bg-muted/50">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-sm text-muted-foreground">
                      Chart visualization would appear here
                    </p>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="month" className="pt-6">
                <div className="h-64 flex items-center justify-center border rounded-lg bg-muted/50">
                  <div className="text-center">
                    <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-sm text-muted-foreground">
                      Monthly trends would appear here
                    </p>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="year" className="pt-6">
                <div className="h-64 flex items-center justify-center border rounded-lg bg-muted/50">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-sm text-muted-foreground">
                      Yearly overview would appear here
                    </p>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
