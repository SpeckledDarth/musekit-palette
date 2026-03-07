interface CourseCardsProps {
  primaryColor: string;
}

const courses = [
  { title: "UI / UX", description: "Design principles and tools for creating intuitive user interfaces.", mentor: "Orlando S.", avatar: "OS" },
  { title: "Front End Dev", description: "Build responsive web pages using HTML, CSS, and JavaScript.", mentor: "James A.", avatar: "JA" },
  { title: "Sound Effects", description: "Create and mix custom audio for games and film projects.", mentor: "Richard C.", avatar: "RC" },
];

export function CourseCards({ primaryColor }: CourseCardsProps) {
  return (
    <div className="rounded-lg bg-card border border-card-border p-5" data-testid="example-courses">
      <h3 className="text-sm font-semibold mb-4">Continue Watching</h3>
      <div className="grid grid-cols-3 gap-3">
        {courses.map((course) => (
          <div
            key={course.title}
            className="rounded-lg bg-background border border-border p-4 flex flex-col"
            data-testid={`course-${course.title.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <h4 className="text-xs font-semibold" style={{ color: primaryColor }}>
              {course.title}
            </h4>
            <p className="text-[10px] text-muted-foreground mt-1 mb-4 leading-relaxed flex-1">
              {course.description}
            </p>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-[8px] font-semibold text-muted-foreground">
                {course.avatar}
              </div>
              <div>
                <p className="text-[10px] font-medium">{course.mentor}</p>
                <p className="text-[8px] text-muted-foreground">Mentor</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
