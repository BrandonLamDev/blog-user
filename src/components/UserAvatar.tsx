import { Avatar } from "@mui/material";

export type UserAvatarType = {
    displayName: string;
    avatarUrl: string | null;
    /** Width and height in px. */
    size?: number;
};

/** The user's avatar, or their first initial when they have none. */
export const UserAvatar = ({ displayName, avatarUrl, size = 40 }: UserAvatarType) => (
    <Avatar
        src={avatarUrl ?? undefined}
        alt={displayName}
        sx={{ width: size, height: size }}
    >
        {displayName.charAt(0).toUpperCase()}
    </Avatar>
);
