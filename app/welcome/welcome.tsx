import Marquee from "~/components/marquee";

const Card = () => {
  return (
    <div className="border border-gray-300 bg-white text-slate-900 rounded-lg p-5 mr-10 w-72">
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }, (_, j) => (
          <svg
            key={`star-${j}`}
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-star-icon lucide-star"
          >
            <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
          </svg>
        ))}
      </div>
      <div className="flex items-start gap-1">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="42"
          height="42"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-quote-icon lucide-quote"
        >
          <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
          <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
        </svg>
        <div className="flex flex-col gap-5">
          <p className="text-base mt-2">
            Excellent communication and attention to detail. The project was
            delivered on time and on budget.
          </p>
          <div className="flex items-center gap-2">
            <img
              src="https://images.unsplash.com/photo-1604004555489-723a93d6ce74?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="user"
              className="size-9 rounded-full object-cover"
            />
            <p className="text-base">Emily Carter</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export function Welcome() {
  return (
    <main className="flex flex-col items-center justify-center h-screen gap-10">
      <Marquee speed={0.4}>
        {Array.from({ length: 3 }, (_, i) => (
          <Card key={`card-${i}-left`} />
        ))}
      </Marquee>
      <Marquee isReversed speed={0.4}>
        {Array.from({ length: 3 }, (_, i) => (
          <Card key={`card-${i}-right`} />
        ))}
      </Marquee>
    </main>
  );
}
