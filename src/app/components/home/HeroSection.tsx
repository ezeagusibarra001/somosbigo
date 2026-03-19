import { motion } from "framer-motion";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { CheckBadgeIcon } from "@heroicons/react/24/solid";

interface HeroSection {
  primaryColor?: "primary" | "secondary";
  benefits?: string[];
  title: { text: string; color: string }[];
  subtitle: string;
  primaryButton: {
    text: string;
    onClick: () => void;
  };
  secondaryButton: {
    text: string;
    onClick: () => void;
  };
  imageSrc: string;
}

export default function HeroSection({
  primaryColor = "primary",
  benefits = [],
  title,
  subtitle,
  primaryButton,
  secondaryButton,
  imageSrc,
}: HeroSection) {
  const COLOR_MAP = {
    primary: {
      500: "#B278B6",
      600: "#A174A4",
      700: "#725174",
    },
    secondary: {
      500: "#725174",
      600: "#5C405D",
      700: "#463047",
    },
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-20">
        {/* Benefits Icons */}
        <motion.div
          className="flex flex-wrap gap-2 md:gap-6 mb-8 text-sm text-gray-600"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0, scale: 0.9 },
            visible: {
              opacity: 1,
              scale: 1,
              transition: {
                duration: 0.6,
                ease: "easeOut",
                staggerChildren: 0.15,
              },
            },
          }}
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className="flex items-center gap-2"
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <CheckBadgeIcon
                className="w-5 h-5"
                style={{ color: COLOR_MAP[primaryColor][600] }}
              />
              {benefit}
            </motion.div>
          ))}
        </motion.div>

        {/* Hero Content */}
        <div className="relative">
          <motion.div
            className="max-w-xl"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.7,
                  ease: "easeOut",
                  staggerChildren: 0.15,
                },
              },
            }}
          >
            <motion.h1
              className="text-3xl md:text-5xl lg:text-5xl font-bold text-gray-900 mb-4 flex flex-col gap-2 md:gap-4"
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              {title.map((part, index) => (
                <motion.span
                  key={index}
                  style={{
                    color:
                      part.color === "default"
                        ? ""
                        : COLOR_MAP[primaryColor][500],
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  {part.text}
                </motion.span>
              ))}
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-gray-600 mb-8 whitespace-pre-line"
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              {subtitle}
            </motion.p>

            {/* Buttons with hover effects */}
            <motion.div className="flex flex-wrap gap-4">
              <motion.button
                onClick={primaryButton.onClick}
                className="px-6 py-3 text-white rounded-full transition-colors"
                style={{ backgroundColor: COLOR_MAP[primaryColor][600] }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                {primaryButton.text}
              </motion.button>
              <motion.button
                onClick={secondaryButton.onClick}
                className="px-6 py-3 flex items-center gap-2 rounded-full transition-colors"
                style={{
                  color: COLOR_MAP[primaryColor][600],
                  border: `1px solid ${COLOR_MAP[primaryColor][600]}`,
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                {secondaryButton.text}
                <ChevronRightIcon
                  className="w-4 h-4"
                  style={{ color: COLOR_MAP[primaryColor][600] }}
                />
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Animated Image with key change effect */}
          <motion.img
            key={imageSrc}
            src={imageSrc}
            alt="Banner"
            className="absolute top-0 right-0 w-1/2 h-full hidden lg:block object-contain aspect-square"
            initial={{ opacity: 0, scale: 0.95, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95, x: -50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>
      </div>
    </div>
  );
}
