import Button from "@/src/shared/ui/button";
import Typography from "@/src/shared/ui/typography";

interface NavItemProps {
  label: string;
  icon: React.ReactNode;
  iconFilled: React.ReactNode;
  activeKey: string;
  currentActive: string;
  onClick: (key: string) => void;
}

export const NavItem = ({
  label,
  icon,
  iconFilled,
  activeKey,
  currentActive,
  onClick,
}: NavItemProps) => {
  const isActive = currentActive === activeKey;

  return (
    <Button
      variant="sidebar"
      icon={isActive ? iconFilled : icon}
      onClick={() => onClick(activeKey)}
      className={`w-full justify-start ${
        isActive ? "bg-gray-100" : "hover:bg-gray-50"
      }`}
    >
      <Typography className={isActive ? "font-semibold" : ""}>
        {label}
      </Typography>
    </Button>
  );
};