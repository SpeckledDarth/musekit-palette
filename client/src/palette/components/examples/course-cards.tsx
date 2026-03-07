"use client";

import type { ExampleComponentProps } from "../../types";

const courses = [
  { title: "UI / UX", description: "Design principles and tools for creating intuitive user interfaces.", mentor: "Orlando S.", avatar: "OS" },
  { title: "Front End Dev", description: "Build responsive web pages using HTML, CSS, and JavaScript.", mentor: "James A.", avatar: "JA" },
  { title: "Sound Effects", description: "Create and mix custom audio for games and film projects.", mentor: "Richard C.", avatar: "RC" },
];

export function CourseCards({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 8px)",
        padding: "var(--card-padding, 20px)",
      }}
      data-testid="example-courses"
    >
      <h3
        className="font-semibold mb-4"
        style={{ fontSize: "var(--h2-font-size, 14px)", color: "var(--foreground-color)" }}
      >
        Continue Watching
      </h3>
      <div className="grid grid-cols-3 gap-3">
        {courses.map((course) => (
          <div
            key={course.title}
            className="flex flex-col"
            style={{
              backgroundColor: "var(--background-color)",
              border: "var(--border-width, 1px) solid var(--border-color)",
              borderRadius: "var(--card-radius, 8px)",
              padding: "var(--card-padding, 20px)",
            }}
            data-testid={`course-${course.title.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <h4 className="font-semibold" style={{ fontSize: "var(--small-font-size, 10px)", color: primaryColor }}>
              {course.title}
            </h4>
            <p className="mt-1 mb-4 leading-relaxed flex-1" style={{ fontSize: "var(--small-font-size, 10px)", color: "var(--muted-fg)" }}>
              {course.description}
            </p>
            <div className="flex items-center gap-2">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center font-semibold"
                style={{ fontSize: "8px", backgroundColor: "var(--secondary-bg)", color: "var(--muted-fg)" }}
              >
                {course.avatar}
              </div>
              <div>
                <p className="font-medium" style={{ fontSize: "var(--small-font-size, 10px)", color: "var(--foreground-color)" }}>
                  {course.mentor}
                </p>
                <p style={{ fontSize: "8px", color: "var(--muted-fg)" }}>Mentor</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
