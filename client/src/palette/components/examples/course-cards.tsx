"use client";

import { ArrowRight } from "lucide-react";
import type { ExampleComponentProps } from "../../types";
import courseUiux from "../../assets/course_uiux.png";
import courseFrontend from "../../assets/course_frontend.png";
import courseSound from "../../assets/course_sound.png";

const courses = [
  { title: "UI / UX", description: "Design principles and tools for creating intuitive user interfaces.", mentor: "Orlando S.", avatar: "OS", image: courseUiux },
  { title: "Front End Dev", description: "Build responsive web pages using HTML, CSS, and JavaScript.", mentor: "James A.", avatar: "JA", image: courseFrontend },
  { title: "Sound Effects", description: "Create and mix custom audio for games and film projects.", mentor: "Richard C.", avatar: "RC", image: courseSound },
];

export function CourseCards({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      className="h-full flex flex-col"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-courses"
    >
      <div
        className="flex items-center justify-between gap-2"
        style={{ marginBottom: "var(--spacing-unit, 16px)" }}
      >
        <h3
          className="font-semibold"
          style={{ fontSize: "var(--h3-font-size, 16px)", color: "var(--foreground-color)" }}
        >
          Continue Watching
        </h3>
        <button
          className="flex items-center gap-1 font-medium transition-opacity hover:opacity-80"
          style={{ fontSize: "var(--small-font-size, 12px)", color: "var(--text-accent)" }}
          data-testid="link-view-all-courses"
        >
          View all
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
      <div
        className="flex-1 grid grid-cols-1 sm:grid-cols-3"
        style={{ gap: "calc(var(--spacing-unit, 16px) * 0.75)" }}
      >
        {courses.map((course) => (
          <div
            key={course.title}
            className="flex flex-col overflow-hidden"
            style={{
              backgroundColor: "var(--secondary-bg)",
              border: "var(--border-width, 1px) solid var(--border-color)",
              borderRadius: "calc(var(--card-radius, 20px) * 0.5)",
            }}
            data-testid={`course-${course.title.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <div className="flex-1 min-h-[80px] overflow-hidden">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-full object-cover"
                data-testid={`img-course-${course.title.toLowerCase().replace(/\s+/g, "-")}`}
              />
            </div>
            <div className="flex flex-col" style={{ padding: "calc(var(--card-padding, 24px) * 0.65)" }}>
              <h4
                className="font-bold mb-1 truncate"
                style={{ fontSize: "var(--body-font-size, 15px)", color: "var(--text-accent)" }}
              >
                {course.title}
              </h4>
              <p
                className="leading-relaxed line-clamp-2"
                style={{
                  fontSize: "var(--small-font-size, 12px)",
                  color: "var(--muted-fg)",
                  marginBottom: "var(--spacing-unit, 16px)",
                }}
              >
                {course.description}
              </p>
              <div className="flex items-center gap-2.5">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center font-semibold"
                  style={{
                    fontSize: "calc(var(--small-font-size, 12px) * 0.83)",
                    backgroundColor: `color-mix(in srgb, var(--accent-shade-b) 15%, transparent)`,
                    color: "var(--accent-shade-b)",
                  }}
                >
                  {course.avatar}
                </div>
                <div>
                  <p
                    className="font-medium"
                    style={{ fontSize: "var(--small-font-size, 12px)", color: "var(--foreground-color)" }}
                  >
                    {course.mentor}
                  </p>
                  <p style={{ fontSize: "calc(var(--small-font-size, 12px) * 0.83)", color: "var(--muted-fg)" }}>Mentor</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
