function Category({ categories, setCurrentCategory }) {
  return (
    <aside>
      <ul>
        <li className="mb-8">
          <button
            className="btn border-0 text-[16px] font-righteous tracking-wide bg-[linear-gradient(135deg,var(--dusty-olive),var(--radioactive-grass),var(--black-forest),var(--brilliant-azure),var(--canary-yellow))] text-white uppercase py-6 px-6 rounded-full w-full hover:animate-tada"
            onClick={() => setCurrentCategory("all")}
          >
            All
          </button>
        </li>

        {categories.map((cat) => (
          <li key={cat.name} className="mb-4">
            <button
              className="btn border-0 text-[16px] leading-none font-righteous tracking-wide text-white uppercase py-6 px-6 rounded-full w-full hover:animate-tada"
              style={{ backgroundColor: cat.color }}
              onClick={() => setCurrentCategory(cat.name)}
            >
              {cat.name}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Category;
