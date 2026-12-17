import { nanoid } from "nanoid";

export const initialState = [
    {
      id: nanoid(),
      title: 'Learn Redux',
      description: 'Learn slices',
      category: 'Study',
      priority: 'High',
      completed: false,
      dueDate: '2026-11-30',
    },
    {
      id: nanoid(),
      title: 'Do Task Manager',
      description: 'CRUD + filters',
      category: 'Work',
      priority: 'Medium',
      completed: false,
      dueDate: '2026-12-01',
    },
    {
      id: nanoid(),
      title: 'Buy a milk',
      description: '',
      category: 'Personal',
      priority: 'Low',
      completed: true,
      dueDate: '2026-11-28',
    },
  ];