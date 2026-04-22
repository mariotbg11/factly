import factlyLogo from "../assets/images/factly.png";

function Navbar({ showForm, setShowForm }) {
  return (
    <div className="navbar mb-10 bg-base-100 justify-between">
      <div className="flex items-center">
        <img src={factlyLogo} className="size-15 md:size-20"></img>
        <a className="text-2xl md:text-4xl tracking-wider font-righteous">
          Factly
        </a>
      </div>
      <div>
        <button
          className="btn border-0 text-[14px] md:text-[20px] font-righteous tracking-wide bg-[linear-gradient(135deg,var(--dusty-olive),var(--radioactive-grass),var(--black-forest),var(--brilliant-azure),var(--canary-yellow))] text-white uppercase py-5 px-5 md:py-7 md:px-7 rounded-full hover:animate-tada"
          onClick={() => setShowForm((show) => !show)}
        >
          {showForm ? "Close" : "Share a fact"}
        </button>
      </div>
    </div>
  );
}

export default Navbar;
