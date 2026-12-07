// app/[locale]/not-found.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { House, ArrowLeft, MagnifyingGlass, ArrowClockwise } from '@phosphor-icons/react';
import { useTranslations } from 'next-intl';
import { Button } from "@/components/ui/button"
import { Link } from "@/i18n/navigation"
import { motion } from "motion/react"
import { ShaderAnimation } from '@/components/backgrounds/shader-animation';
import { ShaderLines } from '@/components/backgrounds/shader-lines';

const backgrounds = [ ShaderAnimation , ShaderLines];

export default function NotFound() {
  const [bgIndex, setBgIndex] = useState(0);
  const [isChanging, setIsChanging] = useState(false);
  const t = useTranslations("notFound");

  useEffect(() => {
    // Randomly select background on mount
    setBgIndex(Math.floor(Math.random() * backgrounds.length));
  }, []);

  const changeBackground = () => {
    setIsChanging(true);
    setTimeout(() => {
      setBgIndex((prev) => (prev + 1) % backgrounds.length);
      setIsChanging(false);
    }, 300);
  };

  const BackgroundComponent = backgrounds[bgIndex];

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Animated Background */}
      <div className={`absolute inset-0 transition-opacity duration-300 ${isChanging ? 'opacity-0' : 'opacity-100'}`}>
        <BackgroundComponent />
      </div>

      <div className="absolute inset-0 z-10 bg-background/40 backdrop-blur-sm" />

      {/* Content */}
      <div className="relative z-20 flex min-h-screen flex-col items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* 404 Number */}
          <motion.h1
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-[12rem] font-bold leading-none tracking-tighter text-primary md:text-[16rem]"
          >
            404
          </motion.h1>

          {/* Error Message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-4 space-y-2"
          >
            <h2 className="font-serif text-2xl font-semibold text-foreground md:text-4xl">{t("title")}</h2>
            <p className="mx-auto max-w-md text-base text-muted-foreground md:text-lg">
              {t("message")}
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center"
          >
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/">
                <House className="ms-2 h-5 w-5" />
                {t("goHome")}
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary/50 text-foreground hover:bg-primary/10 bg-transparent"
            >
              <Link href="/blogs">
                <MagnifyingGlass className="ms-2 h-5 w-5" />
                {t("browseBlog")}
              </Link>
            </Button>
          </motion.div>

          {/* Back Link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-8"
          >
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="rtl-flip me-2 h-4 w-4" />
              {t("goBack")}
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}