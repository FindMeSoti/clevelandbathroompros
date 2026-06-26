export function EstimateForm() {
  return (
    <form className="grid gap-4 rounded-3xl border border-[var(--wood)]/60 bg-white p-6 shadow-[0_10px_40px_rgba(17,28,40,0.08)]">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-[var(--charcoal)]">
          Name
          <input className="mt-1 w-full rounded-xl border border-[var(--wood)] px-3 py-2" name="name" />
        </label>
        <label className="text-sm font-medium text-[var(--charcoal)]">
          Phone
          <input className="mt-1 w-full rounded-xl border border-[var(--wood)] px-3 py-2" name="phone" />
        </label>
        <label className="text-sm font-medium text-[var(--charcoal)]">
          Email
          <input className="mt-1 w-full rounded-xl border border-[var(--wood)] px-3 py-2" name="email" />
        </label>
        <label className="text-sm font-medium text-[var(--charcoal)]">
          City
          <input className="mt-1 w-full rounded-xl border border-[var(--wood)] px-3 py-2" name="city" />
        </label>
        <label className="text-sm font-medium text-[var(--charcoal)]">
          Project Type
          <select className="mt-1 w-full rounded-xl border border-[var(--wood)] px-3 py-2" name="projectType">
            <option>Complete Bathroom Remodeling</option>
            <option>Walk-In Shower Installation</option>
            <option>Tub to Shower Conversion</option>
            <option>Bathroom Tile Installation</option>
            <option>Bathroom Flooring</option>
            <option>Vanity Installation</option>
            <option>Bathroom Accessibility Remodeling</option>
          </select>
        </label>
        <label className="text-sm font-medium text-[var(--charcoal)]">
          Estimated Budget
          <select className="mt-1 w-full rounded-xl border border-[var(--wood)] px-3 py-2" name="budget">
            <option>Under $10,000</option>
            <option>$10,000 - $20,000</option>
            <option>$20,000 - $40,000</option>
            <option>$40,000+</option>
          </select>
        </label>
      </div>
      <label className="text-sm font-medium text-[var(--charcoal)]">
        Project Details
        <textarea
          className="mt-1 min-h-28 w-full rounded-xl border border-[var(--wood)] px-3 py-2"
          name="details"
        />
      </label>
      <label className="text-sm font-medium text-[var(--charcoal)]">
        Preferred Contact Method
        <select className="mt-1 w-full rounded-xl border border-[var(--wood)] px-3 py-2" name="contactMethod">
          <option>Phone</option>
          <option>Email</option>
          <option>Text</option>
        </select>
      </label>
      <button
        type="submit"
        className="mt-2 rounded-full bg-[var(--navy)] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#0a2242]"
      >
        Request a Free Estimate
      </button>
      <p className="text-xs text-[var(--muted)]">
        Placeholder form for lead-generation layout. Connect this form to your CRM or email automation.
      </p>
    </form>
  );
}
