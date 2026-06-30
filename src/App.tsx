import { useState } from "react";
import { motion } from "motion/react";

function App() {
  const [icon, setIcon] = useState<"sun" | "moon">("sun");

  const sunraysVariant = {
    hidden: {
      strokeOpacity: 0,
      transition: {
        duration: 0.1,
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
    visible: {
      strokeOpacity: 1,
      transition: {
        staggerChildren: 0.075,
      },
    },
  };

  const sunrayVariant = {
    hidden: {
      opacity: 0,
      pathLength: 0,
      scale: 0,
    },
    visible: {
      opacity: 1,
      pathLength: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
        pathLength: {
          duration: 0.3,
        },
        opacity: {
          duration: 0.2,
        },
        scale: {
          duration: 0.3,
        },
      },
    },
  };

  const sunPath =
    "M57 76C67.4934 76 76 67.4934 76 57C76 46.5066 67.4934 38 57 38C46.5066 38 38 46.5066 38 57C38 67.4934 46.5066 76 57 76Z";

  const moonPath =
    "M57 76C67.4934 76 76 67.4934 76 57C56.373 63.8957 48.7818 54.5779 57 38C46.5066 38 38 46.5066 38 57C38 67.4934 46.5066 76 57 76Z";

  const handleIconChange = () => {
    setIcon((prev) => (prev === "sun" ? "moon" : "sun"));
  };

  return (
    <section className="flex items-center justify-center h-screen">
      <button className="" onClick={handleIconChange}>
        <motion.svg
          width="114"
          height="114"
          viewBox="0 0 114 114"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <motion.path
            animate={
              icon === "sun"
                ? {
                    fillOpacity: 1,
                    strokeOpacity: 1,
                    rotate: 0,
                    stroke: "var(--color-amber-600)",
                    fill: "var(--color-amber-400)",
                    d: sunPath,
                    transition: {
                      type: "spring",
                      mass: 0.55,
                      stiffness: 733,
                      damping: 46,
                    },
                  }
                : {
                    fillOpacity: 1,
                    strokeOpacity: 1,
                    rotate: 360,
                    scale: 2,
                    stroke: "var(--color-blue-600)",
                    fill: "var(--color-blue-400)",
                    d: moonPath,
                    transition: {
                      type: "spring",
                      mass: 0.55,
                      stiffness: 733,
                      damping: 46,
                    },
                  }
            }
            d={sunPath}
          />
          <motion.g
            variants={sunraysVariant}
            initial="visible"
            animate={icon === "sun" ? "visible" : "hidden"}
            className="stroke-4 stroke-amber-500"
            style={{ strokeLinecap: "round" }}
          >
            <motion.path variants={sunrayVariant} d="M57 9.5V19" />
            <motion.path
              variants={sunrayVariant}
              d="M90.5825 23.4175L83.885 30.115"
            />
            <motion.path variants={sunrayVariant} d="M95 57H104.5" />
            <motion.path
              variants={sunrayVariant}
              d="M83.885 83.885L90.5825 90.5825"
            />
            <motion.path variants={sunrayVariant} d="M57 95V104.5" />
            <motion.path
              variants={sunrayVariant}
              d="M30.115 83.885L23.4175 90.5825"
            />
            <motion.path variants={sunrayVariant} d="M9.5 57H19" />
            <motion.path
              variants={sunrayVariant}
              d="M23.4175 23.4175L30.115 30.115"
            />
          </motion.g>
        </motion.svg>
      </button>
    </section>
  );
}

export default App;
