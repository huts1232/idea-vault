"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { type Idea, type IdeaCategory, type IdeaStatus, mockIdeas } from "@/lib/data";

type NewIdeaInput = {
  title: string;
  description: string;
  category: IdeaCategory;
};

type IdeasContextValue = {
  ideas: Idea[];
  addIdea: (input: NewIdeaInput) => Idea;
  updateIdeaStatus: (id: string, status: IdeaStatus) => void;
};

const IdeasContext = createContext<IdeasContextValue | null>(null);

export function IdeasProvider({ children }: { children: ReactNode }) {
  const [ideas, setIdeas] = useState<Idea[]>(mockIdeas);

  const addIdea = useCallback((input: NewIdeaInput) => {
    const idea: Idea = {
      id: `idea-${Date.now()}`,
      title: input.title.trim(),
      description: input.description.trim(),
      category: input.category,
      status: "inbox",
      createdAt: new Date().toISOString(),
    };

    setIdeas((currentIdeas) => [idea, ...currentIdeas]);
    return idea;
  }, []);

  const updateIdeaStatus = useCallback((id: string, status: IdeaStatus) => {
    setIdeas((currentIdeas) =>
      currentIdeas.map((idea) => (idea.id === id ? { ...idea, status } : idea)),
    );
  }, []);

  const value = useMemo(
    () => ({ ideas, addIdea, updateIdeaStatus }),
    [addIdea, ideas, updateIdeaStatus],
  );

  return <IdeasContext.Provider value={value}>{children}</IdeasContext.Provider>;
}

export function useIdeas() {
  const context = useContext(IdeasContext);

  if (!context) {
    throw new Error("useIdeas must be used within an IdeasProvider");
  }

  return context;
}
