import { describe, expect, it } from 'vitest';
import { projectsUsing } from '../src/lib/skills';

const projects = [
  { data: { title: 'Crash Tech', tech: ['C', 'AVL trees', 'Make'] } },
  { data: { title: 'CY-Connect', tech: ['c', 'Make'] } },
];

describe('projectsUsing', () => {
  it('matches case-insensitively', () => {
    expect(projectsUsing('C', projects)).toEqual(['Crash Tech', 'CY-Connect']);
  });
  it('returns an empty list for a skill no project uses', () => {
    expect(projectsUsing('PHP', projects)).toEqual([]);
  });
  it('ignores surrounding spaces', () => {
    expect(projectsUsing(' avl trees ', projects)).toEqual(['Crash Tech']);
  });
});
