import { Chip } from '@mui/material';
import { Heavy0917 } from '../barrel-components';

export interface PrimarySkillChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimarySkillChip({ label = 'PrimarySkillChip', onDelete }: PrimarySkillChipProps) {
  return (
    <>
      <Heavy0917 />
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
