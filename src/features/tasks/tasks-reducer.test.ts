/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { filterTasks, tasksReducer } from './tasks-reducer.ts';

const add = (id: string, title: string) => ({ type: 'add' as const, id, title, createdAt: 0 });

test('add trims the title and puts the newest task first', () => {
  const tasks = tasksReducer(tasksReducer([], add('a', 'first')), add('b', '  second  '));
  assert.deepEqual(
    tasks.map((t) => [t.id, t.title, t.completed]),
    [
      ['b', 'second', false],
      ['a', 'first', false],
    ],
  );
});

test('add ignores blank titles', () => {
  const before = tasksReducer([], add('a', 'x'));
  assert.equal(tasksReducer(before, add('b', '   ')), before);
});

test('toggle flips only the target task', () => {
  const tasks = tasksReducer(tasksReducer([], add('a', 'x')), add('b', 'y'));
  const toggled = tasksReducer(tasks, { type: 'toggle', id: 'a' });
  assert.deepEqual(toggled.map((t) => t.completed), [false, true]);
  assert.deepEqual(tasksReducer(toggled, { type: 'toggle', id: 'a' }).map((t) => t.completed), [false, false]);
});

test('delete removes only the target task', () => {
  const tasks = tasksReducer(tasksReducer([], add('a', 'x')), add('b', 'y'));
  assert.deepEqual(tasksReducer(tasks, { type: 'delete', id: 'b' }).map((t) => t.id), ['a']);
});

test('edit trims the new title and ignores blank titles', () => {
  const tasks = tasksReducer(tasksReducer([], add('a', 'x')), add('b', 'y'));
  const edited = tasksReducer(tasks, { type: 'edit', id: 'a', title: '  renamed ' });
  assert.deepEqual(edited.map((t) => t.title), ['y', 'renamed']);
  assert.equal(tasksReducer(edited, { type: 'edit', id: 'a', title: '  ' }), edited);
});

test('filterTasks returns all, active or completed tasks', () => {
  const tasks = tasksReducer(tasksReducer(tasksReducer([], add('a', 'x')), add('b', 'y')), {
    type: 'toggle',
    id: 'a',
  });
  const ids = (filter: Parameters<typeof filterTasks>[1]) => filterTasks(tasks, filter).map((t) => t.id);
  assert.deepEqual(ids('all'), ['b', 'a']);
  assert.deepEqual(ids('active'), ['b']);
  assert.deepEqual(ids('completed'), ['a']);
});
