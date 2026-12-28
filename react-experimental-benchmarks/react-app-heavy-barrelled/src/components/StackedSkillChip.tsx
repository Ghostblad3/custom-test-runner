import { Chip } from '@mui/material';
import { Heavy0933 } from '../barrel-components';

export interface StackedSkillChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedSkillChip({ label = 'StackedSkillChip', onDelete }: StackedSkillChipProps) {
  return (
    <>
      <Heavy0933 />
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
