import { Button, CircularProgress, InputAdornment, Stack, TextField, Typography } from "@mui/material";
import { CheckCircleOutlined, ErrorOutlined } from "@mui/icons-material";
import { useState } from "react";
import { useIntl } from "react-intl";
import { type MyProfile, useChangePassword, useMyProfile, useUpdateMe, useUsernameAvailability } from "../api";
import { FormCard, PageTitle, PasswordField, QueryState, UserAvatar } from "../components";
import { theme } from "../theme/util";
import { formatDate } from "../util/date";
import { getFieldError, getFormError } from "../util/errors";
import { useDebouncedValue } from "../util/useDebouncedValue";
import {
    BIO_MAX_LENGTH,
    DISPLAY_NAME_MAX_LENGTH,
    isValidHttpUrl,
    isValidPassword,
    isValidUsername,
    PASSWORD_MAX_LENGTH,
    PASSWORD_MIN_LENGTH,
} from "../util/validation";

const stylingClass = {
    summary: {
        alignItems: "center",
        marginBottom: theme.marginLg,
    },
    meta: {
        color: "text.secondary",
    },
    submit: {
        alignSelf: "flex-start",
    },
};

type ProfileField = "username" | "displayName" | "bio" | "avatarUrl";
type ProfileErrors = Partial<Record<ProfileField, string>>;
const PROFILE_FIELDS: ProfileField[] = ["username", "displayName", "bio", "avatarUrl"];

/** Edit username, display name, bio and avatar URL. Starts from the loaded profile. */
const ProfileForm = ({ profile }: { profile: MyProfile }) => {
    const intl = useIntl();
    const update = useUpdateMe();
    const [username, setUsername] = useState(profile.username);
    const [displayName, setDisplayName] = useState(profile.displayName);
    const [bio, setBio] = useState(profile.bio ?? "");
    const [avatarUrl, setAvatarUrl] = useState(profile.avatarUrl ?? "");
    const [errors, setErrors] = useState<ProfileErrors>({});

    // Check availability only for a changed, well-formed username.
    const debouncedUsername = useDebouncedValue(username.trim());
    const usernameChanged =
        debouncedUsername.toLowerCase() !== profile.username.toLowerCase();
    const shouldCheck = usernameChanged && isValidUsername(debouncedUsername);
    const availability = useUsernameAvailability(debouncedUsername, shouldCheck);
    const isChecking =
        username.trim() !== debouncedUsername || (shouldCheck && availability.isFetching);
    const availabilityResult =
        shouldCheck && !isChecking && availability.data
            ? availability.data.available
                ? { text: intl.formatMessage({ id: "username_available" }), ok: true }
                : {
                      text: intl.formatMessage({
                          id: `username_${availability.data.reason ?? "taken"}`,
                      }),
                      ok: false,
                  }
            : undefined;

    const validate = (): ProfileErrors => {
        const result: ProfileErrors = {};
        if (!isValidUsername(username.trim())) {
            result.username = intl.formatMessage({ id: "validation_username" });
        }
        if (displayName.trim().length > DISPLAY_NAME_MAX_LENGTH) {
            result.displayName = intl.formatMessage(
                { id: "validation_max_length" },
                { max: DISPLAY_NAME_MAX_LENGTH },
            );
        }
        if (bio.length > BIO_MAX_LENGTH) {
            result.bio = intl.formatMessage(
                { id: "validation_max_length" },
                { max: BIO_MAX_LENGTH },
            );
        }
        if (avatarUrl.trim() && !isValidHttpUrl(avatarUrl.trim())) {
            result.avatarUrl = intl.formatMessage({ id: "validation_url" });
        }
        return result;
    };

    const handleSubmit = () => {
        const found = validate();
        setErrors(found);
        if (Object.keys(found).length === 0) {
            update.mutate({
                username: username.trim(),
                displayName: displayName.trim() || null,
                bio: bio.trim() || null,
                avatarUrl: avatarUrl.trim() || null,
            });
        }
    };

    const fieldError = (field: ProfileField) =>
        errors[field] ?? getFieldError(intl, update.error, field);
    const usernameError =
        fieldError("username") ??
        (availabilityResult && !availabilityResult.ok ? availabilityResult.text : undefined);

    return (
        <FormCard
            title={intl.formatMessage({ id: "account_profile_title" })}
            error={getFormError(intl, update.error, PROFILE_FIELDS)}
            success={update.isSuccess ? intl.formatMessage({ id: "account_profile_saved" }) : undefined}
            onSubmit={handleSubmit}
        >
            <TextField
                label={intl.formatMessage({ id: "field_username" })}
                autoComplete="username"
                required
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                error={Boolean(usernameError)}
                helperText={usernameError ?? availabilityResult?.text ?? intl.formatMessage({ id: "username_hint" })}
                slotProps={{
                    input: {
                        endAdornment: (
                            <InputAdornment position="end">
                                {isChecking && shouldCheck ? (
                                    <CircularProgress size={20} />
                                ) : availabilityResult?.ok ? (
                                    <CheckCircleOutlined color="success" />
                                ) : availabilityResult ? (
                                    <ErrorOutlined color="error" />
                                ) : null}
                            </InputAdornment>
                        ),
                    },
                }}
            />
            <TextField
                label={intl.formatMessage({ id: "field_display_name" })}
                autoComplete="nickname"
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                error={Boolean(fieldError("displayName"))}
                helperText={fieldError("displayName") ?? intl.formatMessage({ id: "display_name_hint" })}
            />
            <TextField
                label={intl.formatMessage({ id: "field_bio" })}
                multiline
                minRows={3}
                value={bio}
                onChange={(event) => setBio(event.target.value)}
                error={Boolean(fieldError("bio"))}
                helperText={
                    fieldError("bio") ??
                    intl.formatMessage(
                        { id: "character_count" },
                        { count: bio.length, max: BIO_MAX_LENGTH },
                    )
                }
            />
            <TextField
                label={intl.formatMessage({ id: "field_avatar_url" })}
                type="url"
                value={avatarUrl}
                onChange={(event) => setAvatarUrl(event.target.value)}
                error={Boolean(fieldError("avatarUrl"))}
                helperText={fieldError("avatarUrl") ?? intl.formatMessage({ id: "avatar_url_hint" })}
            />
            <Button type="submit" variant="contained" loading={update.isPending} sx={stylingClass.submit}>
                {intl.formatMessage({ id: "action_save" })}
            </Button>
        </FormCard>
    );
};

type PasswordFieldName = "currentPassword" | "newPassword" | "confirmPassword";
type PasswordErrors = Partial<Record<PasswordFieldName, string>>;

const PasswordForm = () => {
    const intl = useIntl();
    const change = useChangePassword();
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [errors, setErrors] = useState<PasswordErrors>({});

    const validate = (): PasswordErrors => {
        const result: PasswordErrors = {};
        if (!currentPassword) {
            result.currentPassword = intl.formatMessage({ id: "validation_required" });
        }
        if (!isValidPassword(newPassword)) {
            result.newPassword = intl.formatMessage(
                { id: "validation_password" },
                { min: PASSWORD_MIN_LENGTH, max: PASSWORD_MAX_LENGTH },
            );
        }
        if (confirmPassword !== newPassword) {
            result.confirmPassword = intl.formatMessage({ id: "validation_password_match" });
        }
        return result;
    };

    const handleSubmit = () => {
        const found = validate();
        setErrors(found);
        if (Object.keys(found).length === 0) {
            change.mutate(
                { currentPassword, newPassword },
                {
                    onSuccess: () => {
                        setCurrentPassword("");
                        setNewPassword("");
                        setConfirmPassword("");
                    },
                },
            );
        }
    };

    const fieldError = (field: PasswordFieldName) =>
        errors[field] ?? getFieldError(intl, change.error, field);

    return (
        <FormCard
            title={intl.formatMessage({ id: "account_password_title" })}
            error={getFormError(intl, change.error, ["currentPassword", "newPassword"])}
            success={change.isSuccess ? intl.formatMessage({ id: "account_password_saved" }) : undefined}
            onSubmit={handleSubmit}
        >
            <PasswordField
                label={intl.formatMessage({ id: "field_current_password" })}
                autoComplete="current-password"
                required
                value={currentPassword}
                onChange={(event) => setCurrentPassword(event.target.value)}
                error={Boolean(fieldError("currentPassword"))}
                helperText={fieldError("currentPassword")}
            />
            <PasswordField
                label={intl.formatMessage({ id: "field_new_password" })}
                autoComplete="new-password"
                required
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
                error={Boolean(fieldError("newPassword"))}
                helperText={
                    fieldError("newPassword") ??
                    intl.formatMessage({ id: "password_hint" }, { min: PASSWORD_MIN_LENGTH })
                }
            />
            <PasswordField
                label={intl.formatMessage({ id: "field_confirm_password" })}
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                error={Boolean(fieldError("confirmPassword"))}
                helperText={fieldError("confirmPassword")}
            />
            <Button type="submit" variant="contained" loading={change.isPending} sx={stylingClass.submit}>
                {intl.formatMessage({ id: "account_password_submit" })}
            </Button>
        </FormCard>
    );
};

/** The signed-in user's profile and password. Behind RequireAuth. */
export const Account = () => {
    const intl = useIntl();
    const query = useMyProfile();
    const profile = query.data;

    return (
        <>
            <PageTitle title={intl.formatMessage({ id: "account_title" })} />
            <QueryState
                isPending={query.isPending}
                isError={query.isError}
                error={query.error}
                onRetry={() => void query.refetch()}
            >
                {profile && (
                    <>
                        <Stack direction="row" spacing={2} sx={stylingClass.summary}>
                            <UserAvatar
                                displayName={profile.displayName}
                                avatarUrl={profile.avatarUrl}
                                size={64}
                            />
                            <div>
                                <Typography variant="h4" component="h1">
                                    {intl.formatMessage({ id: "account_title" })}
                                </Typography>
                                <Typography variant="body2" sx={stylingClass.meta}>
                                    {intl.formatMessage(
                                        { id: "account_summary" },
                                        {
                                            email: profile.email,
                                            date: formatDate(intl, profile.createdAt),
                                        },
                                    )}
                                </Typography>
                            </div>
                        </Stack>
                        {/* Keyed by user, so the form starts from the loaded values. */}
                        <ProfileForm key={profile.id} profile={profile} />
                        <PasswordForm />
                    </>
                )}
            </QueryState>
        </>
    );
};
