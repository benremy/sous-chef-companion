import Link from "next/link";

const pastSessions = [
  {
    id: 1,
    dish: "Perfect Ribeye Steak",
    date: "Today, 7:30 PM",
    duration: "12 min",
    rating: 5,
    doneness: "Medium-Rare",
    maxTemp: 145,
  },
  {
    id: 2,
    dish: "Pasta Carbonara",
    date: "Yesterday, 6:45 PM",
    duration: "18 min",
    rating: 4,
    doneness: "Al Dente",
    maxTemp: 185,
  },
  {
    id: 3,
    dish: "Grilled Salmon",
    date: "Jan 20, 2026",
    duration: "8 min",
    rating: 5,
    doneness: "Medium",
    maxTemp: 125,
  },
  {
    id: 4,
    dish: "Scrambled Eggs",
    date: "Jan 19, 2026",
    duration: "5 min",
    rating: 4,
    doneness: "Soft",
    maxTemp: 165,
  },
  {
    id: 5,
    dish: "Pan-Seared Chicken",
    date: "Jan 18, 2026",
    duration: "15 min",
    rating: 5,
    doneness: "Fully Cooked",
    maxTemp: 165,
  },
  {
    id: 6,
    dish: "Vegetable Stir-Fry",
    date: "Jan 17, 2026",
    duration: "10 min",
    rating: 4,
    doneness: "Crisp-Tender",
    maxTemp: 375,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`h-4 w-4 ${i < rating ? "text-accent" : "text-surface-light"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function History() {
  return (
    <div className="min-h-screen px-4 py-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Cooking History</h1>
          <p className="text-muted">Your past cooking sessions</p>
        </div>

        {/* Stats Summary */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-surface-light bg-surface p-4 text-center">
            <div className="text-2xl font-bold">{pastSessions.length}</div>
            <div className="text-xs text-muted">Total Sessions</div>
          </div>
          <div className="rounded-xl border border-surface-light bg-surface p-4 text-center">
            <div className="text-2xl font-bold text-accent">68 min</div>
            <div className="text-xs text-muted">Total Cook Time</div>
          </div>
          <div className="rounded-xl border border-surface-light bg-surface p-4 text-center">
            <div className="text-2xl font-bold">4.5</div>
            <div className="text-xs text-muted">Avg Rating</div>
          </div>
          <div className="rounded-xl border border-surface-light bg-surface p-4 text-center">
            <div className="text-2xl font-bold text-green-500">0</div>
            <div className="text-xs text-muted">Burnt Dishes</div>
          </div>
        </div>

        {/* Session List */}
        <div className="space-y-4">
          {pastSessions.map((session) => (
            <div
              key={session.id}
              className="group rounded-2xl border border-surface-light bg-surface p-4 transition-colors hover:border-accent/30"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1">
                  <div className="mb-1 flex items-center gap-3">
                    <h3 className="font-semibold">{session.dish}</h3>
                    <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
                      {session.doneness}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
                    <span className="flex items-center gap-1">
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
                        />
                      </svg>
                      {session.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      {session.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z"
                        />
                      </svg>
                      Max {session.maxTemp}°F
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <StarRating rating={session.rating} />
                  <Link
                    href="/dashboard"
                    className="rounded-lg bg-surface-light px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-background"
                  >
                    Cook Again
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
