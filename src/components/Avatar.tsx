import React from "react";

interface AvatarProps {
  avatar?: string;
  name: string;
}

const Avatar: React.FC<AvatarProps> = ({ avatar, name }) => {
  if (avatar) {
    return <img src={avatar} alt={name} className="w-10 h-10 rounded-full" />;
  }
  return (
    <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-sm font-bold">
      {name[0]}
    </div>
  );
};

export default Avatar;
