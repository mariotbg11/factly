import { useState } from "react";
import supabase from "../supabase";

function Fact({ fact, setFacts, categories }) {
  const [isUpdating, setIsUpdating] = useState(false);

  async function handleVote(columnName) {
    setIsUpdating(true);
    const { data: updatedFact, error } = await supabase
      .from("facts")
      .update({ [columnName]: fact[columnName] + 1 })
      .eq("id", fact.id)
      .select();
    setIsUpdating(false);

    console.log(updatedFact);
    if (!error)
      setFacts((facts) =>
        facts.map((f) => (f.id === fact.id ? updatedFact[0] : f)),
      );
  }

  return (
    <li className="text-[18px] leading-normal bg-[#003843ff] mb-4 px-6 py-4 rounded-2xl flex items-center gap-6 max-1200:flex-col max-1200:items-end max-1200:gap-3">
      <p>
        {fact.text}
        <a
          className="text-[#a8a29e] ml-3 duration-300 ease-in visited:text-[#a8a29e] hover:text-[#3b82f6] active:text-[#3b82f6]"
          href={fact.source}
          target="_blank"
        >
          (Source)
        </a>
      </p>
      <span
        className="uppercase text-[14px] font-righteous px-2 py-0.5 rounded-full"
        style={{
          backgroundColor: categories.find((cat) => cat.name === fact.category)
            .color,
        }}
      >
        {fact.category}
      </span>
      <div className="ml-auto shrink-0 flex gap-2">
        <button
          className="bg-[#78716c] text-[16px] px-3 py-1.5 rounded-full font-bold duration-300 ease-in hover:bg-[#292524] cursor-pointer"
          onClick={() => handleVote("votesInteresting")}
          disabled={isUpdating}
        >
          👍 {fact.votesInteresting}
        </button>
        <button
          className="bg-[#78716c] text-[16px] px-3 py-1.5 rounded-full font-bold duration-300 ease-in hover:bg-[#292524] cursor-pointer"
          onClick={() => handleVote("votesMindblowing")}
          disabled={isUpdating}
        >
          🤯 {fact.votesMindblowing}
        </button>
        <button
          className="bg-[#78716c] text-[16px] px-3 py-1.5 rounded-full font-bold duration-300 ease-in hover:bg-[#292524] cursor-pointer"
          onClick={() => handleVote("votesFalse")}
          disabled={isUpdating}
        >
          ⛔️ {fact.votesFalse}
        </button>
      </div>
    </li>
  );
}

export default Fact;
