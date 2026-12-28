import { Chip } from '@mui/material';
import { Heavy0454 } from '../barrel-components';

export interface BorderedSkillChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedSkillChip({ label = 'BorderedSkillChip', onDelete }: BorderedSkillChipProps) {
  return (
    <>
      <Heavy0454 />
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
