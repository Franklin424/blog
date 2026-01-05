import { Avatar, AvatarFallback } from "../display/avatar";

interface UserAvatarProfileProps {
  className?: string;
  showInfo?: boolean;
}

export function UserAvatarProfile({
  className,
  showInfo = false,
}: UserAvatarProfileProps) {

  return (
    <div className='flex items-center gap-2'>
      <Avatar className={className}>
        <AvatarFallback className='rounded-lg'>
          JD
        </AvatarFallback>
      </Avatar>

      {showInfo && (
        <div className='grid flex-1 text-left text-sm leading-tight'>
          <span className='truncate font-semibold capitalize'>John Doe</span>
          <span className='truncate text-xs'>
            johndoe@gmail.com
          </span>
        </div>
      )}
    </div>
  );
}
