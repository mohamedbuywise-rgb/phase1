import { getCategoryIcon } from "@/lib/categoryIcon";

export function CategoryIconTile({
  productName,
  size = "md",
}: {
  productName: string;
  size?: "sm" | "md" | "lg";
}) {
  const Icon = getCategoryIcon(productName);

  const dims = {
    sm: { box: "h-14 w-14", icon: 22 },
    md: { box: "h-20 w-20", icon: 32 },
    lg: { box: "h-28 w-28", icon: 44 },
  }[size];

  return (
    <div
      className={`${dims.box} shrink-0 rounded-2xl bg-goldDiagonal flex items-center justify-center shadow-goldGlow`}
    >
      <Icon size={dims.icon} className="text-ink/90" strokeWidth={1.5} />
    </div>
  );
}
