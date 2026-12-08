"use client";

import { useState } from "react";

const SAMPLE_STUDENTS = [
  { id: "ananya", name: "Ananya Verma", initialAbsent: false },
  { id: "devansh", name: "Devansh Malhotra", initialAbsent: true },
  { id: "diya", name: "Diya Nair", initialAbsent: false },
  { id: "ishaan", name: "Ishaan Joshi", initialAbsent: false },
  { id: "kabir", name: "Kabir Mehta", initialAbsent: false },
];

export function HeroRollCallPreview() {
  const [absentIds, setAbsentIds] = useState<Set<string>>(
    () => new Set(SAMPLE_STUDENTS.filter((s) => s.initialAbsent).map((s) => s.id))
  );

  const toggleStudent = (id: string) => {
    setAbsentIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const presentCount = SAMPLE_STUDENTS.length - absentIds.size;

  return (
    <div
      className="w-full flex flex-col gap-5 select-none"
      aria-label="Interactive batch roll call preview"
    >
      <div className="flex items-baseline justify-between gap-4 px-2">
        <span className="font-heading text-lg font-bold text-[#18181B] dark:text-[#EDEDED]">
          Class 10 Mathematics
        </span>
        <span className="text-base font-semibold tabular-nums text-[#52525B] dark:text-[#A3A3A3]">
          {presentCount} of {SAMPLE_STUDENTS.length} present
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {SAMPLE_STUDENTS.map((student) => {
          const isAbsent = absentIds.has(student.id);
          return (
            <button
              key={student.id}
              type="button"
              onClick={() => toggleStudent(student.id)}
              aria-pressed={!isAbsent}
              className={`w-full min-h-[56px] px-5 py-3.5 rounded-2xl flex items-center justify-between gap-4 text-left transition-colors duration-200 cursor-pointer ${
                isAbsent
                  ? "bg-transparent hover:bg-[#F4F4F0]/70 dark:hover:bg-[#1A1A1A]/70 text-[#52525B] dark:text-[#A3A3A3]"
                  : "bg-[#F4F4F0] dark:bg-[#1A1A1A] hover:bg-[#EAEAE6] dark:hover:bg-[#242424] text-[#18181B] dark:text-[#EDEDED]"
              }`}
            >
              <span
                className={`text-base xl:text-lg font-semibold ${
                  isAbsent ? "line-through decoration-current/40" : ""
                }`}
              >
                {student.name}
              </span>
              <span className="text-base font-medium tabular-nums">
                {isAbsent ? "Absent" : "Present"}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
