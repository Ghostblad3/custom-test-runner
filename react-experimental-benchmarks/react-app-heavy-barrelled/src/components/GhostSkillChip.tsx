import { Chip } from '@mui/material';
import { Heavy0559 } from '../barrel-components';

export interface GhostSkillChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostSkillChip({ label = 'GhostSkillChip', onDelete }: GhostSkillChipProps) {
  return (
    <>
      <Heavy0559 />
      {(
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  )}
    </>
  );
}
