export function NewYearOfferBadge({
  className = "",
}: {
  className?: string;
}) {
  return (
    <span className={`new-year-offer-badge ${className}`.trim()}>
      NEW YEAR 2027 OFFER
    </span>
  );
}
