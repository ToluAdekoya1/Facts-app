import Toggle from "./Toggle";
type FunFact = {
  id: number;
  fact: string;
};
const funFacts: FunFact[] = [
  {
    id: 1,
    fact: "Belize has the national flag with the most colors (12).",
  },
  {
    id: 2,
    fact: "The River Nile is 6,853km long.",
  },
  {
    id: 3,
    fact: "Bamboo is the world's fastest-growing plant.",
  },
  {
    id: 4,
    fact: " Armadillos are considered bulletproof.",
  },
  {
    id: 5,
    fact: "Adult cats only meow to humans, not to other cats.",
  },
  {
    id: 6,
    fact: "Dolphins have specific names for each other.",
  },
];

function App() {
  return <Toggle funFacts={funFacts} />;
}

export default App;
