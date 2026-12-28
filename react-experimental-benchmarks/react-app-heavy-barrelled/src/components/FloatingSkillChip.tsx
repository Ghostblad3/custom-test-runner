import { Chip } from '@mui/material';
import { Heavy0230 } from '../barrel-components';

export interface FloatingSkillChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingSkillChip({ label = 'FloatingSkillChip', onDelete }: FloatingSkillChipProps) {
  return (
    <>
      <Heavy0230 />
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
