import React from 'react'
import { motion, type Variants } from 'framer-motion';
import { Grid2 } from '@mui/material'; 
import { LiveFXRates } from './live-fx-rates';
import { InfoMonthCard } from './info-month-card';
import { TransactionVolume } from './transaction-volume';
import { BusinessAccounts } from './business-accounts';
import { QuickActions } from './quick-actions';
import { CurrentOnboardingStatusBreakdown } from './current-onboarding-statusbreakdown';
import { RecentTransactions } from './recent-transactions';
import { TeamActivity } from './team-activity';
import { DashboardHeader } from './dashboard-header';

// Animation variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: 20 
  },
  visible: { 
    opacity: 1, 
    y: 0,
  },
};

const SuperAdminDashboard = () => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
     <motion.div variants={itemVariants}>
       <Grid2 container spacing={2} sx={{ mb: 2 }}>
         <Grid2 size={{ xxs: 12 }}>
           <motion.div
             initial={{ opacity: 0, y: -10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.4, ease: "easeOut" }}
           >
             <DashboardHeader />
           </motion.div>
         </Grid2>
         <Grid2 size={{ xxs: 12 }}> 
           <motion.div
             initial={{ opacity: 0, scale: 0.98 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
           >
             <LiveFXRates />
           </motion.div>
         </Grid2>
       </Grid2>
     </motion.div>

     <motion.div variants={itemVariants}>
       <Grid2 container spacing={2} sx={{ mb: 2 }}>
         <Grid2 size={{ xxs: 12 }}>
           <motion.div
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
           >
             <InfoMonthCard />
           </motion.div>
         </Grid2>
       </Grid2>
     </motion.div>

     <motion.div variants={itemVariants}>
       <Grid2 container spacing={2} sx={{ mb: 2 }}>
         <Grid2 size={{ xxs: 12, lg: 6, xl: 7 }}>
           <motion.div
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
           >
             <TransactionVolume />
           </motion.div>
         </Grid2>
         <Grid2 size={{ xxs: 12, lg: 6, xl: 5 }}>
           <motion.div
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
           >
             <BusinessAccounts />
           </motion.div>
         </Grid2>
       </Grid2>
     </motion.div>

     <motion.div variants={itemVariants}>
       <Grid2 container spacing={2} sx={{ mb: 2 }}>
         <Grid2 size={{ xxs: 12 }}>
           <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
           >
             <QuickActions />
           </motion.div>
         </Grid2>
       </Grid2>
     </motion.div>
     
     <motion.div variants={itemVariants}>
       <Grid2 container spacing={2} sx={{ mb: 2 }}>
         <Grid2 size={{ xxs: 12, lg: 6 }}>
           <motion.div
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
           >
             <CurrentOnboardingStatusBreakdown />
           </motion.div>
         </Grid2>
         <Grid2 size={{ xxs: 12, lg: 6 }}>
           <motion.div
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.5, delay: 0.55, ease: "easeOut" }}
           >
             <RecentTransactions />
           </motion.div>
         </Grid2>
       </Grid2>
     </motion.div>
      
     <motion.div variants={itemVariants}>
       <Grid2 container spacing={2} sx={{ mb: 2 }}>
         <Grid2 size={{ xxs: 12 }}>
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
           >
             <TeamActivity />
           </motion.div>
         </Grid2>
       </Grid2>
     </motion.div>
    </motion.div>
  )
}

export default SuperAdminDashboard;