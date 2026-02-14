import { motion } from 'framer-motion';
import { ConfigForm } from './ConfigForm';
import { PhotoUploader } from './PhotoUploader';
import { AiParser } from './AiParser';
import { BatteryDataGrid } from './BatteryDataGrid';
import { StickyActionBar } from './StickyActionBar';

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.4,
            ease: [0.25, 0.1, 0.25, 1.0] as const // Mechanical linear-ish ease
        }
    }
};

export function MainLayout() {
    return (
        <>
            <motion.div
                className="space-y-8 md:space-y-12 pb-32"
                variants={containerVariants}
                initial="hidden"
                animate="show"
            >
                {/* SECTION 1: Config */}
                <motion.section id="config" className="scroll-mt-20" variants={itemVariants}>
                    <ConfigForm />
                </motion.section>

                {/* SECTION 2: Photos */}
                <motion.section id="photos" className="scroll-mt-20" variants={itemVariants}>
                    <PhotoUploader />
                </motion.section>

                {/* SECTION 3: Data */}
                <motion.section id="battery-data" className="scroll-mt-20 space-y-8" variants={itemVariants}>
                    <div className="flex flex-col lg:flex-row gap-8 items-start">
                        <div className="w-full lg:w-1/3 sticky top-24 z-0">
                            <AiParser />
                        </div>
                        <div className="w-full lg:w-2/3">
                            <BatteryDataGrid />
                        </div>
                    </div>
                </motion.section>
            </motion.div>

            <StickyActionBar />
        </>
    );
}
