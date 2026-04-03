import React from 'react'
import { motion, type Variants } from 'framer-motion';
import { QuickActions } from './quick-actions';
import { DashboardHeader } from './dashboard-header';
// import { LiveFXRates } from './live-fx-rates';
import { TransactionVolume } from './transaction-volume';
import { RecentTransactions } from './recent-transactions';
import { Beneficiaries } from './beneficiaries';
import { Grid2 } from '@mui/material';
import { MyAccounts } from './my-accounts';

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

const CompanyOwnerDashboard = () => {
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
         {/* <Grid2 size={{ xxs: 12 }}> 
           <motion.div
             initial={{ opacity: 0, scale: 0.98 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
           >
             <LiveFXRates />
           </motion.div>
         </Grid2> */}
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
             <MyAccounts />
           </motion.div>
         </Grid2>
       </Grid2>
     </motion.div>

     <motion.div variants={itemVariants}>
       <Grid2 container spacing={2} sx={{ mb: 2 }}>
         <Grid2 size={{ xxs: 12 }}>
           <motion.div
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
           >
             <TransactionVolume />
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
       <Grid2 container spacing={2} sx={{ mb: 2, alignItems: 'stretch' }}>
         <Grid2 size={{ xxs: 12, lg: 6 }}>
         <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
             style={{ width: '100%', height: '100%'}}
           >
             <Beneficiaries />
           </motion.div>
         </Grid2>
         <Grid2 size={{ xxs: 12, lg: 6 }} sx={{ display: 'flex' }}>
           <motion.div
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.5, delay: 0.55, ease: "easeOut" }}
             style={{ width: '100%', height: '100%',  }}
           >
             <RecentTransactions />
           </motion.div>
         </Grid2>
       </Grid2>
     </motion.div>
    </motion.div>
  )
}

export default CompanyOwnerDashboard;