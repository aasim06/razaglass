import { Box, Typography } from '@mui/material';
import { BRAND_CONFIG } from 'config';

const CeoSignature = ({ width = 185 }) => {
  return (
    <Box sx={{ width, textAlign: 'left', display: 'inline-block' }}>
      <Typography
        variant="body2"
        sx={{
          fontFamily: 'Arial, sans-serif',
          fontWeight: 900,
          fontStyle: 'italic',
          color: '#000000',
          fontSize: '0.78rem',
          mb: 2.2,
          lineHeight: 1.15
        }}
      >
        {BRAND_CONFIG.companyName}
      </Typography>

      {/* Solid Signature Line */}
      <Box sx={{ borderBottom: '1.5px solid #000000', width: '100%', mb: 0.4 }} />

      {/* Proprietor Name & Role */}
      <Typography
        variant="body2"
        sx={{
          fontFamily: 'Arial, sans-serif',
          fontWeight: 800,
          color: '#000000',
          fontSize: '0.78rem',
          lineHeight: 1.2
        }}
      >
        {BRAND_CONFIG.proprietorName}
      </Typography>
      <Typography
        variant="body2"
        sx={{
          fontFamily: 'Arial, sans-serif',
          fontWeight: 800,
          color: '#000000',
          fontSize: '0.70rem',
          lineHeight: 1.2
        }}
      >
        {BRAND_CONFIG.proprietorRole}
      </Typography>
    </Box>
  );
};

export default CeoSignature;
