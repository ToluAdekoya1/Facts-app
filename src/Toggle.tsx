import { useState } from "react";
type FunFact = {
  id: number;
  fact: string;
};
type FunFactsProps = {
  funFacts: FunFact[];
};

export default function Toggle({ funFacts }: FunFactsProps) {
  const [index, setIndex] = useState(0); 
  // index is previously 0
  const [animation, setAnimation] = useState("");
  const navigate = (direction: "left" | "right") => {
    //it can only be the word "left" or the word "right"
    //direction is the argument

    setAnimation(direction === "left" ? "slide-left" : "slide-right");
    setTimeout(() => {
      //setTimeout is basically a timer. It says: "Wait 400 milliseconds, THEN do what's inside."
      setIndex((prev) =>
        direction === "left"
          ? (prev - 1 + funFacts.length) % funFacts.length//funfacts.length is added to prevent 0, review.
          : (prev + 1) % funFacts.length //2 % 3 - 2/3 rem
      );
      setAnimation(""); // reset after index updates
    }, 400); // match your animation duration
  };
  return (
    <div
      className="min-h-screen flex flex-col justify-center
      items-center"
    >
      <section
        className="overflow-hidden ring-2 ring-violet-500 ring-offset-2 shadow-lg shadow-violet-500/50 
      rounded-md w-120 h-70 flex items-center justify-center"
      >
        <h2 className={`${animation} text-2xl text-center max-w-md`}>
          {funFacts[index]?.fact} {/* The ?. prevents crashes if data is missing. */}
        </h2>
      </section>

      <div className="flex mt-6">
        <button onClick={() => navigate("left")} className="btn-primary">
          {" "}
          {/*previous button*/}
          Previous
        </button>
        <button onClick={() => navigate("right")} className="btn-primary">
          Next
        </button>
      </div>
    </div>
  );
}
