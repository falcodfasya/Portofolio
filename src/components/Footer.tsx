"use client";

import { Download, Code } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-dark-panel border-t border-dark-border py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          <div className="text-center md:text-left">
            <Link href="/" className="font-bold text-2xl glow-text text-brand tracking-tighter inline-block mb-2">
              PORTO<span className="text-white">FALCO</span>
            </Link>
            <p className="text-gray-400 max-w-sm">
              Engineering robust backend architectures and delivering premium digital experiences.
            </p>
          </div>

          <div className="flex flex-col items-center gap-6">
            <div className="flex gap-4">
              <a href="#" className="p-2 text-gray-400 hover:text-brand transition-colors bg-dark-base rounded-full border border-dark-border hover:border-brand/50">
                <Code className="w-5 h-5" />
              </a>
            </div>

            <a href="/cv.pdf" download className="inline-block">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-brand/10 border border-brand text-brand px-6 py-3 rounded-full font-bold hover:bg-brand hover:text-dark-base transition-colors"
              >
                <Download className="w-4 h-4" />
                Download CV
              </motion.button>
            </a>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-dark-border text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} PortoFalco. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
