import Badge from "../shared/Badge.jsx";

export default function RoomTierBadge({ tier }) {
  return (
    <Badge tone="neutral" pill={false}>
      {tier}
    </Badge>
  );
}
