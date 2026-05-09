import { EllipsisVertical, UserCircleIcon } from "@/src/shared/icons";
import Button from "@/src/shared/ui/button";
import Typography from "@/src/shared/ui/typography";

const AuthSection = () => {
  return (
    <div className="flex items-center gap-4">
      <EllipsisVertical size={24} />

      <Button variant="signin">
        <UserCircleIcon />

        <Typography variant="link">
          Sign in
        </Typography>
      </Button>
    </div>
  );
};

export default AuthSection;