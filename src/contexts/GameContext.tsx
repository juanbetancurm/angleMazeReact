import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Player, GameSession, Maze, GameStatus, Command } from '../types';
import { gameAPI } from '@services/api';

interface GameState {
  player: Player | null;
  session: GameSession | null;
  maze: Maze | null;
  status: GameStatus;
}

interface GameContextType extends GameState {
  startNewGame: (playerName: string, course: string, mazeId: number) => Promise<void>;
  completeGame: (
    commands_used: number,
    completion_time: number,
    command_history: Command[]  // ← Changed from any[] to Command[]
  ) => Promise<void>;
  resetGame: () => void;
  setStatus: (status: GameStatus) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

// Moved hook to separate export with comment to satisfy Fast Refresh
interface GameProviderProps {
  children: ReactNode;
}

export const GameProvider: React.FC<GameProviderProps> = ({ children }) => {
  const [gameState, setGameState] = useState<GameState>({
    player: null,
    session: null,
    maze: null,
    status: 'idle',
  });

  const startNewGame = async (playerName: string, course: string, mazeId: number) => {
    try {
      const session = await gameAPI.startGame({
        player_name: playerName,
        course: course,
        maze_id: mazeId,
      });

      setGameState({
        player: session.player,
        session: session,
        maze: session.maze,
        status: 'playing',
      });
    } catch (error) {
      console.error('Failed to start game:', error);
      throw error;
    }
  };

  const completeGame = async (
    commands_used: number,
    completion_time: number,
    command_history: Command[]  // ← Changed from any[] to Command[]
  ) => {
    if (!gameState.session) {
      throw new Error('No active game session');
    }

    try {
      const updatedSession = await gameAPI.completeGame(gameState.session.id, {
        completed: true,
        commands_used,
        completion_time,
        command_history,
      });

      setGameState((prev) => ({
        ...prev,
        session: updatedSession,
        status: 'completed',
      }));
    } catch (error) {
      console.error('Failed to complete game:', error);
      throw error;
    }
  };

  const resetGame = () => {
    setGameState({
      player: null,
      session: null,
      maze: null,
      status: 'idle',
    });
  };

  const setStatus = (status: GameStatus) => {
    setGameState((prev) => ({ ...prev, status }));
  };

  const value: GameContextType = {
    ...gameState,
    startNewGame,
    completeGame,
    resetGame,
    setStatus,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

// Export hook separately to satisfy React Fast Refresh
// eslint-disable-next-line react-refresh/only-export-components
export const useGame = (): GameContextType => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
};