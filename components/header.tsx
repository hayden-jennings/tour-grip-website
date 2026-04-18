"use client";

export function Header() {
  const handleClick = () => {
    document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="site-header">
      <span className="site-header__title">TourGrip</span>
      <button className="site-header__cta" onClick={handleClick} type="button">
        Join Waitlist
      </button>
    </header>
  );
}
