import { Chip } from '@mui/material';
import { Heavy0285 } from '../barrel-components';

export interface SubtleSkillChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleSkillChip({ label = 'SubtleSkillChip', onDelete }: SubtleSkillChipProps) {
  return (
    <>
      <Heavy0285 />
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
