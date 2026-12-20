import type { SkillGroup as SkillGroupType } from "@/lib/site";

type SkillGroupProps = {
  group: SkillGroupType;
};

export function SkillGroup({ group }: SkillGroupProps) {
  return (
    <div>
      <h3 className="border-b border-border pb-2.5 font-mono text-[11px] leading-[1.5] font-medium tracking-[0.08em] text-text-muted uppercase">
        {group.label}
      </h3>
      <ul>
        {group.items.map((item) => (
          <li
            key={item}
            className="border-b border-border py-2 text-[15px] leading-[1.6] text-text-secondary last:border-b-0"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
