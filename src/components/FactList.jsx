import Fact from "./Fact";

function FactList({ facts, setFacts, categories }) {
  if (facts.length === 0) {
    return (
      <p className="text-center text-2xl font-medium uppercase">
        No facts in this category for now! Time to create the first one 😉
      </p>
    );
  }

  return (
    <section>
      <ul>
        {facts.map((fact) => (
          <Fact
            key={fact.id}
            fact={fact}
            setFacts={setFacts}
            categories={categories}
          />
        ))}
      </ul>
      <p>There are {facts.length} facts so far. Let's add another fact!</p>
    </section>
  );
}

export default FactList;
