const ProfileInfo = () => {
  return (
    <section
      aria-label="Profile information"
      className="mt-3 rounded-2xl border border-border-secondary bg-background-secondary p-3 shadow-soft sm:mt-4 sm:p-5"
    >
      <div className="flex items-start gap-3 sm:items-center sm:gap-4">
        <div
          className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-primary-200 text-lg font-semibold text-primary-800 ring-4 ring-background-primary sm:h-16 sm:w-16"
          aria-label="Hossein Talebi avatar"
        >
          HT
        </div>
        <div className="min-w-0">
          <h2 className="text-lg font-semibold text-text-primary">
            Hossein Talebi
          </h2>
          <p className="body-xs-r mt-0.5 text-text-secondary">
            @hossein-talebi
          </p>
          <p className="body-xs-r mt-2 max-w-xl text-text-primary">
            Exploring ideas and everyday finds.
          </p>
        </div>
      </div>
    </section>
  )
}

export { ProfileInfo }
