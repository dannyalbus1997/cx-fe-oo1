import { Box, Typography, useTheme } from '@mui/material';
import { CommonCard } from '@root/components/cards/custom-card/common-card';
import React from 'react';
import { LiveStreamingIcon, ArrowDownLeftIcon, ArrowUpRightIcon } from "@root/images";
import Image from 'next/image';

interface FXRate {
  from: string;
  to: string;
  rate: string;
  change: string;
  isPositive: boolean;
}

const fxRatesData: FXRate[] = [
  { from: 'GBP', to: 'EUR', rate: '1.4945', change: '+1.35%', isPositive: true },
  { from: 'EUR', to: 'GBP', rate: '0.6745', change: '+1.35%', isPositive: false },
  { from: 'GBP', to: 'USDT', rate: '0.4945', change: '+1.35%', isPositive: false },
  { from: 'USDT', to: 'GBP', rate: '2.1445', change: '+1.35%', isPositive: true },
  { from: 'USDT', to: 'EUR', rate: '1.7384', change: '+1.35%', isPositive: false },
  { from: 'EUR', to: 'USDT', rate: '0.9483', change: '+1.35%', isPositive: true },
];

const LiveFXRates = () => {
  const theme = useTheme();
  const typography = theme.typography;
  return (
    <CommonCard
      customStyles={{
        bgcolor: 'background.paper',
        borderRadius: 2,
        p: { xs: 2, sm: 3 },
        mt: 0,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: { xs: 2, md: 2, lg: 3, xl: 4 },
          alignItems: { xs: 'flex-start', md: 'center' },
          width: '100%',
        }}
      >
        {/* Header Section */}
        <Box sx={{ display: 'flex', flexDirection: 'column', width: { xs: '100%', sm: '100%', md: '20%', lg: '15%', xl: '15%' } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.4 }}>
            <Image src={LiveStreamingIcon} alt="Live Streaming" width={24} height={24} />
            <Typography
              variant="textMdMedium"
              sx={{
                color: 'grayscale.500',
              }}
            >
              Live
            </Typography>
              
          </Box>
          <Typography
            variant="textLgBold"
            sx={{
              color: 'grayscale.900',
            }}
          >
            Live FX Rates
          </Typography>
        </Box>

        {/* FX Rates Section */}
        <Box
          sx={{
            width: '100%',
            overflowX: 'auto',
            // Set a maxWidth for horizontal scrolling in mobile/tablet
            maxWidth: '100%',
            '&::-webkit-scrollbar': {
              height: '4px',
            },
            '&::-webkit-scrollbar-track': {
              background: '#f1f1f1',  
              borderRadius: '4px',
            },
            '&::-webkit-scrollbar-thumb': {
              background: '#888',
              borderRadius: '4px',
            },
          }}
        >
          <Box
            sx={{
              display: 'flex',
              // flexDirection: { xs: 'column', sm: 'row' },
              gap: { xs: 2, sm: 0 },
              minWidth: { xs: fxRatesData.length * 200, sm: '100%' },
              width: 'max-content',
            }}
          >
            {fxRatesData.map((rate, index) => (
              <Box
                key={`${rate.from}-${rate.to}`}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1,
                  minWidth: { xs: '160px', sm: 'auto' },
                  flex: { xs: '0 0 auto', sm: 1 },
                  px: { xs: 1, sm: 0 },
                  py: 1,
                  borderRight: {
                    xs: index < fxRatesData.length - 1 ? '1px solid #E0E0E0' : 'none',
                    sm: index < fxRatesData.length - 1 ? '1px solid #E0E0E0' : 'none',
                  },
                  pr: {
                    xs: index < fxRatesData.length - 1 ? 2.5 : 0,
                    sm: index < fxRatesData.length - 1 ? 2.5 : 0,
                  },
                  pl: {
                    xs: index > 0 ? 2.5 : 0,
                    sm: index > 0 ? 2.5 : 0,
                  },
                }}
              >
                {/* Currency Pair */}
                <Typography
                  variant="textSmMedium"
                  sx={{
                    color: 'grayscale.500',
                  }}
                >
                  {rate.from} → {rate.to}
                </Typography>

                {/* Rate and Change Container */}
                <Box
                  sx={{
                    display: 'flex',
                    // flexDirection: { xs: 'column', sm: 'row' },
                    gap: 1,
                    alignItems: { xs: 'flex-start', sm: 'flex-start' },
                  }}
                >
                  {/* Rate Value */}
                  <Box
                    sx={{
                      bgcolor: 'common.white',
                      border: `1px solid ${theme.palette.grayscale[300]}`,
                      borderRadius: '20px',
                      px: 1,
                      display: 'inline-block',
                    }}
                  >
                    <Typography
                      variant="textSmMedium"
                      sx={{
                        color: 'grayscale.800',
                      }}
                    >
                      {rate.rate}
                    </Typography>
                  </Box>

                  {/* Change Indicator */}
                  <Box
                    sx={{
                      bgcolor: rate.isPositive ? 'success.50' : 'error.50',
                      borderRadius: '20px',
                      px: 1,
                      py: 0.5,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      {rate.isPositive ? (
                        <Image src={ArrowUpRightIcon} alt="Arrow Up Right" width={12} height={12} />
                      ) : (
                        <Image src={ArrowDownLeftIcon} alt="Arrow Down Left" width={12} height={12} />
                      )}
                    </Box>
                    <Typography
                      variant="textSmMedium"
                      sx={{
                        color: rate.isPositive ? 'success.500' : 'error.500',
                      }}
                    >
                      {rate.change}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </CommonCard>
  );
};

export default LiveFXRates;