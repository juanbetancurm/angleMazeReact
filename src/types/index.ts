// API Response Types matching Django backend

export interface Maze {
  id: number;
  name: string;
  difficulty: 'easy' | 'medium' | 'hard';
  maze_data: MazeData;
  created_at: string;
  updated_at: string;
}

export interface MazeData {
  width: number;
  height: number;
  walls: Wall[];
  paths: Path[];
  enemies: Enemy[];
  start_position: Position;
  exit_position: Position;
}

export interface Wall {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Path {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Enemy {
  x: number;
  y: number;
  size: number;
}

export interface Position {
  x: number;
  y: number;
}

export interface Player {
  id: number;
  name: string;
  course: string;
  created_at: string;
}

export interface GameSession {
  id: number;
  player: Player;
  maze: Maze;
  completed: boolean;
  score: number;
  commands_used: number;
  completion_time: number;
  command_history: Command[];
  created_at: string;
  updated_at: string;
}

export interface Command {
  type: 'forward' | 'left' | 'right';
  value: number;
  timestamp: number;
}

// API Request Types

export interface StartGameRequest {
  player_name: string;
  course: string;
  maze_id: number;
}

export interface CompleteGameRequest {
  completed: boolean;
  commands_used: number;
  completion_time: number;
  command_history: Command[];
  score?: number;
}

// Game State Types

export type GameStatus = 'idle' | 'playing' | 'completed' | 'failed';

export interface GameState {
  player: Player | null;
  session: GameSession | null;
  maze: Maze | null;
  status: GameStatus;
}
