import { Chip } from '@mui/material';
import { Heavy0245 } from '../barrel-components';

export interface SoftSkillChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftSkillChip({ label = 'SoftSkillChip', onDelete }: SoftSkillChipProps) {
  return (
    <>
      <Heavy0245 />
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
