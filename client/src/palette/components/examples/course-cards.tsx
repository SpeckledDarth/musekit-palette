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
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-courses"
    >
      <div className="flex items-center justify-between gap-2 mb-4">
        <h3
          className="font-semibold"
          style={{ fontSize: "var(--h3-font-size, 16px)", color: "var(--foreground-color)" }}
        >
          Continue Watching
        </h3>
        <button
          className="flex items-center gap-1 font-medium transition-opacity hover:opacity-80"
          style={{ fontSize: "var(--small-font-size, 12px)", color: primaryColor }}
          data-testid="link-view-all-courses"
        >
          View all
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {courses.map((course) => (
          <div
            key={course.title}
            className="flex flex-col overflow-hidden"
            style={{
              backgroundColor: "var(--background-color)",
              border: "var(--border-width, 1px) solid var(--border-color)",
              borderRadius: "calc(var(--card-radius, 20px) * 0.6)",
            }}
            data-testid={`course-${course.title.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <img
              src={course.image}
              alt={course.title}
              className="w-full object-cover"
              style={{
                height: "120px",
                borderTopLeftRadius: "calc(var(--card-radius, 20px) * 0.6 - var(--border-width, 1px))",
                borderTopRightRadius: "calc(var(--card-radius, 20px) * 0.6 - var(--border-width, 1px))",
              }}
              data-testid={`img-course-${course.title.toLowerCase().replace(/\s+/g, "-")}`}
            />
            <div className="flex flex-col flex-1" style={{ padding: "calc(var(--card-padding, 24px) * 0.66)" }}>
            <h4
              className="font-bold mb-1"
              style={{ fontSize: "var(--body-font-size, 15px)", color: primaryColor }}
            >
              {course.title}
            </h4>
            <p
              className="leading-relaxed flex-1 mb-4"
              style={{ fontSize: "var(--small-font-size, 12px)", color: "var(--muted-fg)" }}
            >
              {course.description}
            </p>
            <div className="flex items-center gap-2.5">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center font-semibold"
                style={{
                  fontSize: "calc(var(--small-font-size, 12px) * 0.83)",
                  backgroundColor: `${primaryColor}15`,
                  color: primaryColor,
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
