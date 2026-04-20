import { useState } from "react";
import supabase from "../supabase";

function isValidHttpUrl(string) {
  let url;

  try {
    url = new URL(string);
  } catch (_) {
    return false;
  }

  return url.protocol === "http:" || url.protocol === "https:";
}

function FactForm({ setFacts, setShowForm, categories }) {
  const [text, setText] = useState("");
  const [source, setSource] = useState("");
  const [category, setCategory] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const textLength = text.length;

  async function handleSubmit(e) {
    // 1. Prevent browser reload
    e.preventDefault();
    console.log(text, source, category);

    // 2. Check if data is valid. If valid, create a new fact
    if (text && isValidHttpUrl(source) && category && textLength <= 200) {
      // 3. Upload fact to Supabase and receive the new fact object
      setIsUploading(true);
      const { data: newFact, error } = await supabase
        .from("facts")
        .insert([{ text, source, category }])
        .select();
      setIsUploading(false);

      // 4. Add the new fact to the UI: add the fact to state
      if (!error) setFacts((facts) => [newFact[0], ...facts]);

      // 5. Reset input field
      setText("");
      setSource("");
      setCategory("");

      // 6. Close the form
      setShowForm(false);
    }
  }

  return (
    <form
      className="bg-[#003843ff] mb-10 px-5 md:px-10 py-4 flex items-center gap-4 max-1000:flex-col max-1000:items-stretch rounded-2xl"
      onSubmit={handleSubmit}
    >
      <input
        className="w-55 max-1000:w-auto bg-teal-50 border-0 rounded-full p-4 text-[18px] text-black placeholder-[#a8a29e] first:grow"
        type="text"
        placeholder="Share a fact with the world..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={isUploading}
      />
      <span className="font-semibold text-[18px] mr-4.5">
        {200 - textLength}
      </span>
      <input
        className="w-55 max-1000:w-auto bg-teal-50 border-0 rounded-full p-4 text-[18px] text-black placeholder-[#a8a29e]"
        type="text"
        placeholder="Trustworthy source..."
        value={source}
        onChange={(e) => setSource(e.target.value)}
        disabled={isUploading}
      />
      <select
        className="w-55 max-1000:w-auto bg-teal-50 border-0 rounded-full p-4 text-[18px] text-[#a8a29e]"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        disabled={isUploading}
      >
        <option>Choose category:</option>

        {categories.map((cat) => (
          <option key={cat.name} value={cat.name}>
            {cat.name.toUpperCase()}
          </option>
        ))}
      </select>
      <button className="btn border-0 text-[20px] font-righteous tracking-wide bg-[linear-gradient(135deg,var(--dusty-olive),var(--radioactive-grass),var(--black-forest),var(--brilliant-azure),var(--canary-yellow))] text-white uppercase py-7 px-7 rounded-full hover:animate-tada">
        Post
      </button>
    </form>
  );
}

export default FactForm;
