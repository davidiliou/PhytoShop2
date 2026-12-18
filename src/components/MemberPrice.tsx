import { catalogMemberPrice } from "../lib/loyalty";
import { formatEUR } from "../lib/money";

interface Props {
  productId: string;
  cents: number;
  active: boolean;
  prominent?: boolean;
}

export function MemberPrice({ productId, cents, active, prominent = false }: Props) {
  const priced = catalogMemberPrice(productId, cents, active);
  if (!priced.badge) {
    return <p className="price">{formatEUR(cents)}</p>;
  }
  return (
    <div className={`member-price${prominent ? " is-prominent" : ""}`} data-testid={`member-price-${productId}`}>
      <p className="member-offer-badge">{priced.badge}</p>
      <p className="compare">{formatEUR(priced.catalogCents)}</p>
      <p className="price is-member">{formatEUR(priced.memberCents)}</p>
    </div>
  );
}
