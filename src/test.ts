import type { Maze } from './types';

const testMaze: Maze = {
  id: 1,
  name: 'Test',
  difficulty: 'easy',
  maze_data: {
    width: 800,
    height: 600,
    walls: [],
    paths: [],
    enemies: [],
    start_position: { x: 0, y: 0 },
    exit_position: { x: 100, y: 100 },
  },
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

console.log(testMaze);
