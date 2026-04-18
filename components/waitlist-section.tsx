"use client";

export function WaitlistSection() {
  return (
    <section className="waitlist-section" id="waitlist">
      <div className="waitlist-form">
        <h2 className="waitlist-form__title">TourGrip</h2>
        <p className="waitlist-form__subtitle">Built for better contact</p>

        <form onSubmit={(e) => e.preventDefault()}>
          <input
            className="waitlist-form__input"
            type="email"
            placeholder="Email"
            autoComplete="email"
          />
          <div className="waitlist-form__row">
            <input
              className="waitlist-form__input"
              type="text"
              placeholder="First Name"
              autoComplete="given-name"
            />
            <input
              className="waitlist-form__input"
              type="text"
              placeholder="Last Name"
              autoComplete="family-name"
            />
          </div>
          <input
            className="waitlist-form__input"
            type="tel"
            placeholder="Phone Number"
            autoComplete="tel"
          />
          <button className="waitlist-form__submit" type="submit">
            Join Waitlist
          </button>
        </form>
      </div>
    </section>
  );
}
