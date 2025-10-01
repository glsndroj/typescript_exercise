"use client";
import { useState } from "react";
import { Card } from "./_components/Card";
import { AnimatePresence, motion } from "motion/react";

export type Cardtype = {
  name: string;
  age: number;
  email: string;
  number: number;
};

const mockData: Cardtype[] = [
  {
    name: "Galsandorj",
    age: 32,
    email: "galsandooorj@gmail.com ",
    number: 86115255,
  },
  {
    name: "Ariuntuguldur",
    age: 18,
    email: "ariukablabla@gmail.com ",
    number: 88112637,
  },
  {
    name: "Baldan",
    age: 41,
    email: "baldanblabla@gmail.com ",
    number: 99261522,
  },
];

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <>
      <div className=" flex flex-col gap-2 p-20">
        <AnimatePresence mode="wait">
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className=" bg-gray-100 text-black w-fit rounded-md p-3 items-center">
              <Card card={mockData[currentIndex]} />
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="flex gap-3">
          {currentIndex == 0 ? null : (
            <button
              className="px-4 bg-amber-400 cursor-pointer rounded-md"
              onClick={() => {
                setCurrentIndex(currentIndex - 1);
              }}
            >
              Previous
            </button>
          )}
          {currentIndex == 2 ? null : (
            <button
              className="px-4 bg-amber-400 cursor-pointer rounded-md"
              onClick={() => {
                setCurrentIndex(currentIndex + 1);
              }}
            >
              Next
            </button>
          )}
        </div>
      </div>
    </>
  );
}
