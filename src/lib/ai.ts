// Content of the AI Implementation offer, shared by the /ai-implementation page and the home
// preview. Keys are typed (TKey), so a typo fails `astro check`.
import type { TKey } from '../i18n';
import type { Color } from './content';

export interface AiStep {
  n: number;
  color: Color;
  titleKey: TKey;
  descKey: TKey;
  getKey: TKey;
}

export const aiSteps: AiStep[] = [1, 2, 3, 4, 5].map((n, i) => ({
  n,
  color: (['cyan', 'blue', 'purple', 'pink', 'green'] as const)[i],
  titleKey: `ai_step_${n}_title` as TKey,
  descKey: `ai_step_${n}_desc` as TKey,
  getKey: `ai_step_${n}_get` as TKey,
}));
