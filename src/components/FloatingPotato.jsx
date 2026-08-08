import { motion } from "framer-motion";
import floatingPotatoImg from "@/assets/papaversa.png";
import "./FloatingPotato.css";
export default function FloatingPotato() {
  return (
    <motion.img
      src={floatingPotatoImg}
      alt="Papa flotante"
      className="potato"
      animate={{
        y: [0, -20, 0],
        rotate: [0, 3, -3, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}
